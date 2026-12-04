import { useState } from "react";
import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import "./onboarding.css";

/* Mock onboarding: no real auth. Every path ends in onComplete(), which App uses to show Home. */

type Step = "register" | "login" | "forgot" | "welcome";
type Field = "name" | "email" | "phone" | "gaurdian_name" | "gaurdian_phone" | "school" | "level" | "password";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const SCHOOLS = [
  "King’s College Lagos",
  "Queens College",
  "Grange School",
  "Lagos State Model College",
  "Atlantic Hall",
  "Corona Secondary School",
  "Command Secondary School",
];
const LEVELS = ["JSS3", "SS1", "SS2", "SS3"];

const rules: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().split(/\s+/).filter(Boolean).length < 2 ? "Enter your first and last name." : ""),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email, for example abdul@example.com.",
  phone: (v) =>
    /^(0|\+?234)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, ""))
      ? ""
      : "Enter a valid phone number, for example 0803 123 4567.",
  gaurdian_name: (v) => (v.trim().split(/\s+/).filter(Boolean).length < 2 ? "Enter your first and last name." : ""),
  gaurdian_phone: (v) =>
    /^(0|\+?234)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, ""))
      ? ""
      : "Enter a valid phone number, for example 0803 123 4567.",

  school: (v) => (SCHOOLS.includes(v) ? "" : "Choose your school from the list."),
  level: (v) => (v ? "" : "Choose your class level."),
  password: (v) => (v.length >= 8 ? "" : "Use at least 8 characters."),
};

const tidyPhone = (v: string) => {
  const d = v.replace(/[\s-]/g, "").replace(/^\+?234/, "0");
  return /^0\d{10}$/.test(d) ? d.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3") : v;
};

const ICONS: Record<string, ReactNode> = {
  arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
  check: <path d="m5 12 4 4L19 6" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7 3v4M17 3v4M3 10h18" />
    </>
  ),
  test: (
    <>
      <path d="M9 3h6l1 3h4v15H4V6h4z" />
      <path d="m8 13 2 2 5-5M9 3v3h6V3" />
    </>
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />,
};

function Icon({ name, size = 18 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function Logo() {
  return (
    <div className="logo">
      <img src="stemhub.png" alt="stemhub" width={120} height={30} />
    </div>
  );
}

function Shell({ right, children }: { right?: ReactNode; children: ReactNode }) {
  return (
    <div className="ob-shell">
      <header className="ob-top">
        <Logo />
        {right}
      </header>
      {children}
    </div>
  );
}

function FieldWrap({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="ob-field">
      <label htmlFor={id}>{label}</label>
      {children}
      <div className="ob-error" id={`${id}-err`} role="alert">
        {error ? `⚠ ${error}` : ""}
      </div>
    </div>
  );
}

function PasswordInput({ id, value, onChange, onBlur, invalid, autoComplete }: {
  id: string; value: string; onChange: (v: string) => void; onBlur?: () => void; invalid: boolean; autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="ob-password">
      <input id={id} type={show ? "text" : "password"} value={value} autoComplete={autoComplete}
        aria-invalid={invalid} aria-describedby={`${id}-err`}
        onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />
      <button type="button" onClick={() => setShow(!show)} aria-pressed={show}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

function Register({ onDone, onLogin }: { onDone: () => void; onLogin: () => void }) {
  const [v, setV] = useState<Values>({ name: "", email: "", gaurdian_name: "", gaurdian_phone: "", phone: "", school: "", level: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const matches = SCHOOLS.filter((s) => s.toLowerCase().includes(v.school.toLowerCase()));

  const set = (f: Field, val: string) => {
    setV((p) => ({ ...p, [f]: val }));
    if (errors[f]) setErrors((p) => ({ ...p, [f]: rules[f](val) }));
  };
  const check = (f: Field, val = v[f]) => setErrors((p) => ({ ...p, [f]: rules[f](val) }));
  const pick = (s: string) => {
    set("school", s);
    check("school", s);
    setOpen(false);
    setActive(-1);
  };
  const onSchoolKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive(Math.min(active + 1, matches.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
    else if (e.key === "Enter" && open && active >= 0) { e.preventDefault(); pick(matches[active]); }
    else if (e.key === "Escape") setOpen(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const fields = Object.keys(rules) as Field[];
    const next: Errors = {};
    fields.forEach((f) => (next[f] = rules[f](v[f])));
    setErrors(next);
    const bad = fields.find((f) => next[f]);
    if (bad) { document.getElementById(`ob-${bad}`)?.focus(); return; }
    setBusy(true);
    window.setTimeout(() => {
      if (/taken/i.test(v.email)) { // demo: lets reviewers see the "email already used" state
        setBusy(false);
        setErrors({ email: "This email already has an account." });
        document.getElementById("ob-email")?.focus();
        return;
      }
      onDone();
    }, 900);
  };

  return (
    <Shell right={<button className="ob-link" onClick={onLogin}>Log in</button>}>
      <main className="ob-register">
        <section className="ob-hero">
          <p className="eyebrow">Academic Challenge 2025</p>
          <h1>Join the StemHub Academic Challenge.</h1>
          <p>Live classes, practice and a mock test, with a community that helps you feel ready.</p>
          <div className="ob-chips"><span>6 classes</span><span>1 mock test</span><span>Student community</span></div>
          <div className="test-art ob-art" aria-hidden="true">
            <div className="book-shape"><span>A</span><span>B</span><span>C</span></div>
            <div className="pencil" />
            <i className="spark s1" /><i className="spark s2" /><i className="spark s3" />
          </div>
        </section>

        <form className="ob-card" onSubmit={submit} noValidate>
          <p className="eyebrow">Create your account</p>
          <h2>Tell us about you.</h2>
          <p className="ob-sub">It takes about a minute. Times are shown in Nigerian time (WAT).</p>

          <FieldWrap id="ob-name" label="Full name" error={errors.name}>
            <input id="ob-name" autoComplete="name" value={v.name} aria-invalid={!!errors.name} aria-describedby="ob-name-err"
              onChange={(e) => set("name", e.target.value)} onBlur={() => check("name")} />
          </FieldWrap>
          <FieldWrap id="ob-email" label="Email address" error={errors.email}>
            <input id="ob-email" type="email" inputMode="email" autoComplete="email" value={v.email} aria-invalid={!!errors.email} aria-describedby="ob-email-err"
              onChange={(e) => set("email", e.target.value)} onBlur={() => check("email")} />
            {errors.email?.includes("already") && (
              <button type="button" className="ob-link ob-inline" onClick={onLogin}>Log in instead</button>
            )}
          </FieldWrap>
          <FieldWrap id="ob-phone" label="Phone number" error={errors.phone}>
            <input id="ob-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 123 4567" value={v.phone} aria-invalid={!!errors.phone} aria-describedby="ob-phone-err"
              onChange={(e) => set("phone", e.target.value)}
              onBlur={() => { const t = tidyPhone(v.phone); setV((p) => ({ ...p, phone: t })); check("phone", t); }} />
          </FieldWrap>
          <FieldWrap id="ob-gaurdian-name" label="Guardian's name" error={errors.gaurdian_name}>
            <input id="ob-gaurdian-name" autoComplete="name" value={v.gaurdian_name} aria-invalid={!!errors.gaurdian_name} aria-describedby="ob-gaurdian-name-err"
              onChange={(e) => set("gaurdian_name", e.target.value)} onBlur={() => check("gaurdian_name")} />
          </FieldWrap>
          <FieldWrap id="ob-gaurdian-phone" label="Guardian's phone number" error={errors.gaurdian_phone}>
            <input id="ob-gaurdian-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 123 4567" value={v.gaurdian_phone} aria-invalid={!!errors.gaurdian_phone} aria-describedby="ob-gaurdian-phone-err"
              onChange={(e) => set("gaurdian_phone", e.target.value)}
              onBlur={() => { const t = tidyPhone(v.gaurdian_phone); setV((p) => ({ ...p, gaurdian_phone: t })); check("gaurdian_phone", t); }} />
          </FieldWrap>
          <FieldWrap id="ob-school" label="School" error={errors.school}>
            <div className="ob-combo">
              <input id="ob-school" role="combobox" aria-expanded={open} aria-controls="ob-school-list" aria-autocomplete="list"
                aria-activedescendant={active >= 0 ? `ob-opt-${active}` : undefined} autoComplete="off" placeholder="Start typing your school"
                value={v.school} aria-invalid={!!errors.school} aria-describedby="ob-school-err"
                onFocus={() => setOpen(true)}
                onChange={(e) => { set("school", e.target.value); setOpen(true); setActive(-1); }}
                onBlur={() => { setOpen(false); check("school"); }} onKeyDown={onSchoolKey} />
              {open && (
                <ul id="ob-school-list" role="listbox">
                  {matches.map((s, i) => (
                    <li key={s} id={`ob-opt-${i}`} role="option" aria-selected={i === active}
                      onMouseDown={(e) => { e.preventDefault(); pick(s); }}>{s}</li>
                  ))}
                  <li className="ob-help" role="presentation">
                    {matches.length === 0 && "No school found. "}Can’t find your school? Contact StemHub to have it added.
                  </li>
                </ul>
              )}
            </div>
          </FieldWrap>
          <FieldWrap id="ob-level" label="Class level" error={errors.level}>
            <select id="ob-level" value={v.level} aria-invalid={!!errors.level} aria-describedby="ob-level-err"
              onChange={(e) => { set("level", e.target.value); check("level", e.target.value); }}>
              <option value="">Choose your class</option>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </FieldWrap>
          <FieldWrap id="ob-password" label="Password" error={errors.password}>
            <PasswordInput id="ob-password" value={v.password} invalid={!!errors.password} autoComplete="new-password"
              onChange={(val) => set("password", val)} onBlur={() => check("password")} />
          </FieldWrap>

          <div className="ob-actions">
            <button className="primary-button ob-submit" type="submit" disabled={busy}>
              {busy ? "Creating your account…" : <>Join the challenge <Icon name="arrow" /></>}
            </button>
          </div>
          <p className="ob-switch">Already registered? <button type="button" className="ob-link" onClick={onLogin}>Log in</button></p>
        </form>
      </main>
    </Shell>
  );
}

function Login({ onDone, onRegister, onForgot }: { onDone: () => void; onRegister: () => void; onForgot: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = { email: rules.email(email), password: password ? "" : "Enter your password." };
    setErrors(next);
    if (next.email || next.password) return;
    setBusy(true);
    window.setTimeout(onDone, 700); // mock: any valid email + password signs in
  };
  return (
    <Shell right={<button className="ob-link" onClick={onRegister}>Register</button>}>
      <main className="ob-single">
        <form className="ob-card" onSubmit={submit} noValidate>
          <p className="eyebrow">Welcome back</p>
          <h2>Log in to stemhub.</h2>
          <p className="ob-sub">Pick up your classes and mock test where you left off.</p>
          <FieldWrap id="ob-l-email" label="Email address" error={errors.email}>
            <input id="ob-l-email" type="email" inputMode="email" autoComplete="email" value={email} aria-invalid={!!errors.email} aria-describedby="ob-l-email-err" onChange={(e) => setEmail(e.target.value)} />
          </FieldWrap>
          <FieldWrap id="ob-l-password" label="Password" error={errors.password}>
            <PasswordInput id="ob-l-password" value={password} invalid={!!errors.password} autoComplete="current-password" onChange={setPassword} />
          </FieldWrap>
          <div className="ob-actions">
            <button className="primary-button ob-submit" type="submit" disabled={busy}>
              {busy ? "Logging in…" : <>Log in <Icon name="arrow" /></>}
            </button>
          </div>
          <p className="ob-switch"><button type="button" className="ob-link" onClick={onForgot}>Forgot password?</button></p>
        </form>
      </main>
    </Shell>
  );
}

function Forgot({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const m = rules.email(email);
    setError(m);
    if (!m) setSent(true); // same message whether or not the email exists
  };
  return (
    <Shell right={<button className="ob-link" onClick={onBack}>Back to log in</button>}>
      <main className="ob-single">
        <form className="ob-card" onSubmit={submit} noValidate>
          <p className="eyebrow">Reset password</p>
          <h2>{sent ? "Check your email." : "Forgot your password?"}</h2>
          <p className="ob-sub">
            {sent ? "If that email has an account, we’ve sent a link to set a new password." : "Enter your email and we’ll send a reset link."}
          </p>
          {sent ? (
            <button type="button" className="secondary-button ob-submit" onClick={onBack}>Back to log in</button>
          ) : (
            <>
              <FieldWrap id="ob-f-email" label="Email address" error={error}>
                <input id="ob-f-email" type="email" inputMode="email" value={email} aria-invalid={!!error} aria-describedby="ob-f-email-err" onChange={(e) => setEmail(e.target.value)} />
              </FieldWrap>
              <div className="ob-actions">
                <button className="primary-button ob-submit" type="submit">Send reset link <Icon name="arrow" /></button>
              </div>
            </>
          )}
        </form>
      </main>
    </Shell>
  );
}

const SLIDES: { icon: keyof typeof ICONS; title: string; text: string; tag: string }[] = [
  { icon: "calendar", title: "Join live classes.", text: "Your Zoom link appears shortly before each class. Tap “I’m attending this class” while attendance is open. Times are in WAT.", tag: "Classes" },
  { icon: "test", title: "Take the mock test.", text: "One question at a time. Answers save as you go, and you see your score when you submit.", tag: "Mock test" },
  { icon: "message", title: "Learn out loud.", text: "Ask questions, share ideas and help someone else understand.", tag: "Community" },
];

function Welcome({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  const last = i === SLIDES.length - 1;
  return (
    <Shell right={!last ? <button className="ob-link" onClick={onDone}>Skip</button> : undefined}>
      <main className="ob-welcome">
        <section className="ob-welcome-art" aria-hidden="true">
          <div className="ob-ring one" /><div className="ob-ring two" />
          <span className="ob-welcome-icon"><Icon name={s.icon} size={44} /></span>
          <i>{s.tag}</i>
        </section>
        <section className="ob-welcome-copy">
          <p className="eyebrow">You’re registered</p>
          <h1 key={i}>{s.title}</h1>
          <p className="ob-lead">{s.text}</p>
          <div className="ob-dots" role="img" aria-label={`Step ${i + 1} of ${SLIDES.length}`}>
            {SLIDES.map((_, n) => <i key={n} className={n === i ? "on" : ""} />)}
          </div>
          <div className="ob-welcome-actions">
            {i > 0 && <button className="secondary-button" onClick={() => setI(i - 1)}>← Back</button>}
            <button className="primary-button" onClick={() => (last ? onDone() : setI(i + 1))}>
              {last ? "Go to my dashboard" : "Next"} <Icon name={last ? "check" : "arrow"} />
            </button>
          </div>
        </section>
      </main>
    </Shell>
  );
}

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>("register");
  if (step === "login") return <Login onDone={() => setStep("welcome")} onRegister={() => setStep("register")} onForgot={() => setStep("forgot")} />;
  if (step === "forgot") return <Forgot onBack={() => setStep("login")} />;
  if (step === "welcome") return <Welcome onDone={onComplete} />;
  return <Register onDone={() => setStep("welcome")} onLogin={() => setStep("login")} />;
}