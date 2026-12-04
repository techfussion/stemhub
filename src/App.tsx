import { useState } from "react";
import Onboarding from "./Onboarding";

type IconName =
  | "home"
  | "calendar"
  | "users"
  | "bell"
  | "user"
  | "arrow"
  | "clock"
  | "check"
  | "play"
  | "book"
  | "heart"
  | "message"
  | "plus"
  | "school"
  | "test"
  | "chart"
  | "settings"
  | "search"
  | "more"
  | "menu";

const paths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V21h13V9.5M9.5 21v-7h5v7" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7 3v4M17 3v4M3 10h18" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  play: <path d="m9 7 8 5-8 5Z" />,
  book: (
    <>
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5z" />
      <path d="M4 5.5v16" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  school: (
    <>
      <path d="m3 10 9-6 9 6-9 6z" />
      <path d="M6 12v6M18 12v6M4 20h16" />
    </>
  ),
  test: (
    <>
      <path d="M9 3h6l1 3h4v15H4V6h4z" />
      <path d="m8 13 2 2 5-5M9 3v3h6V3" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
};

const socials: { label: string; href: string; icon: React.ReactNode; filled?: boolean }[] = [
  { label: "Instagram", href: "https://instagram.com/stemhubx", icon: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>) },
  { label: "X", href: "https://x.com/stemhub", filled: true, icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /> },
  { label: "Facebook", href: "https://facebook.com/STEMHUBborderless", icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  { label: "LinkedIn", href: "https://linkedin.com/company/stemhub", icon: (<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>) },
  { label: "YouTube", href: "https://youtube.com/@stemhub", icon: (<><path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.4a2.8 2.8 0 0 0-1.9 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 1.9 2c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.4a2.8 2.8 0 0 0 1.9-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z" /><path d="m9.75 15 5.75-3-5.75-3z" /></>) },
];

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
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

const classData = [
  {
    subject: "Mathematics",
    detail: "Quadratic equations",
    date: "Today",
    time: "4:00 PM",
    tone: "live",
    label: "Live in 28 min",
    icon: "∑",
  },
  {
    subject: "Physics",
    detail: "Waves & sound",
    date: "Tomorrow",
    time: "3:30 PM",
    tone: "upcoming",
    label: "Upcoming",
    icon: "λ",
  },
  {
    subject: "Chemistry",
    detail: "Organic compounds",
    date: "Fri, 20 Dec",
    time: "4:00 PM",
    tone: "upcoming",
    label: "Upcoming",
    icon: "C",
  },
];

const adminNav: { label: string; icon: IconName }[] = [
  { label: "Overview", icon: "home" },
  { label: "Schools", icon: "school" },
  { label: "Students", icon: "users" },
  { label: "Events", icon: "calendar" },
  { label: "Classes", icon: "book" },
  { label: "Tests", icon: "test" },
  { label: "Results", icon: "chart" },
  { label: "Community", icon: "message" },
];

function Avatar({ initials, color = "purple" }: { initials: string; color?: string }) {
  return <span className={`avatar ${color}`}>{initials}</span>;
}

function StudentHeader({
  section,
  onSection,
}: {
  section: string;
  onSection: (s: string) => void;
}) {
  const nav = [
    ["Home", "home"],
    ["My Events", "calendar"],
    ["Community", "users"],
  ] as const;
  return (
    <header className="student-header">
      <Logo />
      <nav className="student-nav" aria-label="Student navigation">
        {nav.map(([label, icon]) => (
          <button
            className={section === label ? "active" : ""}
            onClick={() => onSection(label)}
            key={label}
          >
            <Icon name={icon} size={18} /> {label}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="icon-button notification"
          aria-label="Notifications"
          onClick={() => onSection("Notifications")}
        >
          <Icon name="bell" />
          <span>3</span>
        </button>
        <button className="profile-button" onClick={() => onSection("Profile")}>
          <Avatar initials="AO" />
          <span>
            <strong>Abdul</strong>
            <small>Student</small>
          </span>
        </button>
      </div>
    </header>
  );
}

function TestBanner({ onStart }: { onStart: () => void }) {
  return (
    <section className="test-banner">
      <div className="test-art" aria-hidden="true">
        <div className="book-shape">
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </div>
        <div className="pencil" />
        <i className="spark s1" />
        <i className="spark s2" />
        <i className="spark s3" />
      </div>
      <div className="test-copy">
        <span className="eyebrow">Mock examination</span>
        <h2>Ready when you are.</h2>
        <p>Your JAMB Preparation Mock Test is now available. You have 60 minutes once you begin.</p>
        <button className="primary-button" onClick={onStart}>
          Start test <Icon name="arrow" size={18} />
        </button>
      </div>
      <div className="test-meta">
        <span>
          <Icon name="clock" size={17} /> 60 minutes
        </span>
        <span>
          <Icon name="test" size={17} /> 50 questions
        </span>
      </div>
    </section>
  );
}

function ClassCard({ item, onOpen }: { item: (typeof classData)[number]; onOpen: () => void }) {
  return (
    <button className="class-card" onClick={onOpen}>
      <span className={`subject-icon ${item.tone}`}>{item.icon}</span>
      <span className="class-info">
        <span className="class-topline">
          <strong>{item.subject}</strong>
          <em className={item.tone}>{item.label}</em>
        </span>
        <span className="class-detail">{item.detail}</span>
        <span className="class-time">
          <Icon name="calendar" size={15} /> {item.date}
          <i />
          {item.time} WAT
        </span>
      </span>
      <span className="round-arrow">
        <Icon name="arrow" size={17} />
      </span>
    </button>
  );
}

function Dashboard({
  onEvent,
  onClass,
  onTest,
}: {
  onEvent: () => void;
  onClass: () => void;
  onTest: () => void;
}) {
  return (
    <main className="page student-page">
      <section className="welcome">
        <div>
          <p className="eyebrow">Tuesday, 17 December</p>
          <h1>
            Hi, Abdul <span className="wave">✦</span>
          </h1>
          <p>Small steps every day. Let’s keep learning.</p>
        </div>
        <div className="streak">
          <span>
            <Icon name="play" size={17} />
          </span>
          <div>
            <strong>4 day streak</strong>
            <small>Keep showing up</small>
          </div>
        </div>
      </section>
      <TestBanner onStart={onTest} />
      <div className="dashboard-grid">
        <section>
          <div className="section-title">
            <div>
              <span className="index">01</span>
              <h2>Upcoming classes</h2>
            </div>
            <button onClick={onEvent}>
              View schedule <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="class-list">
            {classData.map((item) => (
              <ClassCard item={item} onOpen={onClass} key={item.subject} />
            ))}
          </div>
        </section>
        <aside className="event-card" onClick={onEvent}>
          <div className="event-orbit">
            <span>STEM</span>
            <i />
            <i />
          </div>
          <span className="registered">
            <Icon name="check" size={13} /> Registered
          </span>
          <div className="event-copy">
            <p className="eyebrow">My event</p>
            <h3>
              Academic
              <br />
              Challenge 2025
            </h3>
            <p>6 classes · 1 mock test</p>
            <button aria-label="View event">
              <Icon name="arrow" />
            </button>
          </div>
        </aside>
      </div>
      <section className="bottom-grid">
        <article className="mini-card community-mini">
          <div className="mini-head">
            <span className="mini-icon purple">
              <Icon name="users" />
            </span>
            <button>
              <Icon name="arrow" size={17} />
            </button>
          </div>
          <p className="eyebrow">My community</p>
          <h3>Learn together.</h3>
          <div className="stats">
            <span>
              <strong>12</strong>Posts
            </span>
            <span>
              <strong>4</strong>Replies
            </span>
            <span>
              <strong>28</strong>Helpful
            </span>
          </div>
        </article>
        <article className="mini-card result-mini">
          <div className="mini-head">
            <span className="mini-icon amber">
              <Icon name="chart" />
            </span>
            <span className="pending">Pending</span>
          </div>
          <p className="eyebrow">My results</p>
          <h3>Good things take time.</h3>
          <p className="muted">
            Your score will appear here after you complete the mock examination.
          </p>
        </article>
      </section>
    </main>
  );
}

function EventsPage({ onClass }: { onClass: () => void }) {
  return (
    <main className="page student-page">
      <section className="inner-hero">
        <p className="eyebrow">My event</p>
        <h1>
          Academic Challenge
          <br />
          <em>2025</em>
        </h1>
        <p>
          A focused week of live lessons, practice and community support to help you feel ready.
        </p>
      </section>
      <section className="timeline">
        <div className="timeline-head">
          <span>6 learning sessions</span>
          <span>All times shown in WAT</span>
        </div>
        {[
          ["Day 1", "Mathematics", "Functions & quadratic equations", "Attended", "done"],
          ["Day 2", "Physics", "Motion, waves & sound", "Open now", "open"],
          ["Day 3", "Chemistry", "Organic compounds", "Upcoming", ""],
          ["Day 4", "English", "Comprehension & lexis", "Upcoming", ""],
        ].map(([day, subject, detail, status, state]) => (
          <button className="timeline-row" onClick={onClass} key={day}>
            <span className="day">{day}</span>
            <span className={`timeline-dot ${state}`}>
              <Icon name={state === "done" ? "check" : "book"} size={17} />
            </span>
            <span className="timeline-title">
              <strong>{subject}</strong>
              <small>{detail}</small>
            </span>
            <span className="timeline-date">
              18 Dec
              <br />
              <small>4:00 PM</small>
            </span>
            <span className={`status ${state}`}>{status}</span>
            <Icon name="arrow" />
          </button>
        ))}
      </section>
    </main>
  );
}

function ClassDetail({ onBack }: { onBack: () => void }) {
  const [attended, setAttended] = useState(false);
  return (
    <main className="page student-page detail-page">
      <button className="back" onClick={onBack}>
        ← Back to event
      </button>
      <section className="class-hero">
        <div>
          <span className="subject-icon live">∑</span>
          <p className="eyebrow">Mathematics · Day 1</p>
          <h1>
            Quadratic
            <br />
            equations
          </h1>
        </div>
        <div className="class-date">
          <span>18</span>
          <small>
            December
            <br />
            2025
          </small>
        </div>
      </section>
      <div className="detail-grid">
        <section className="about-class">
          <p className="eyebrow">About this class</p>
          <p>
            Learn how to solve quadratic equations using factorisation, completing the square and
            the quadratic formula. Bring your notebook and calculator.
          </p>
          <div>
            <span>
              <Icon name="clock" /> 4:00–5:30 PM WAT
            </span>
            <span>
              <Icon name="users" /> 124 students
            </span>
          </div>
        </section>
        <aside className="action-panel">
          <div>
            <span className="action-count">01</span>
            <div>
              <p className="eyebrow">Join class</p>
              <h3>Class starts in 28:14</h3>
              <p>The Zoom room is open. Join a few minutes early.</p>
              <button className="primary-button">
                Join Zoom class <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
          <div>
            <span className="action-count">02</span>
            <div>
              <p className="eyebrow">Attendance</p>
              {attended ? (
                <div className="success-note">
                  <Icon name="check" />
                  <span>
                    <strong>Attendance marked</strong>
                    <small>Today at 3:42 PM</small>
                  </span>
                </div>
              ) : (
                <>
                  <h3>Attendance is open</h3>
                  <p>Let us know you’re here before 5:30 PM.</p>
                  <button className="secondary-button" onClick={() => setAttended(true)}>
                    I’m attending this class <Icon name="check" size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Community() {
  const [helpful, setHelpful] = useState(false);
  const [view, setView] = useState<"feed" | "create" | "detail">("feed");
  const [reply, setReply] = useState("");
  const [postedReply, setPostedReply] = useState(false);
  const [postType, setPostType] = useState<"question" | "post">("question");
  if (view === "create") {
    return (
      <main className="page student-page composer-page">
        <button className="back" onClick={() => setView("feed")}>
          ← Back to community
        </button>
        <section className="composer-card">
          <div className="composer-head">
            <div>
              <p className="eyebrow">Create something useful</p>
              <h1>Share with your community.</h1>
            </div>
            <button className="close-button" onClick={() => setView("feed")} aria-label="Close">
              ×
            </button>
          </div>
          <div className="post-type-toggle">
            <button
              className={postType === "question" ? "active" : ""}
              onClick={() => setPostType("question")}
            >
              Ask a question
            </button>
            <button
              className={postType === "post" ? "active" : ""}
              onClick={() => setPostType("post")}
            >
              Share a post
            </button>
          </div>
          <label className="composer-field">
            <span>
              {postType === "question" ? "What would you like help with?" : "What did you learn?"}
            </span>
            <textarea
              placeholder={
                postType === "question"
                  ? "Explain where you got stuck. Clear questions get better answers."
                  : "Share a useful idea, tip or learning moment."
              }
              maxLength={600}
            />
            <small>0 / 600</small>
          </label>
          <div className="composer-row">
            <label className="select-field">
              <span>Subject</span>
              <select defaultValue="">
                <option value="" disabled>
                  Choose a subject
                </option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>English</option>
              </select>
            </label>
            <label className="select-field">
              <span>Video link · optional</span>
              <input placeholder="YouTube, Vimeo or Google Drive" />
            </label>
          </div>
          <button className="upload-zone">
            <span>
              <Icon name="plus" />
            </span>
            <strong>Add photos</strong>
            <small>Camera or gallery · up to 4 images</small>
          </button>
          <div className="composer-footer">
            <span>Your draft stays here if your connection drops.</span>
            <button className="primary-button" onClick={() => setView("feed")}>
              Publish {postType} <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>
      </main>
    );
  }
  if (view === "detail") {
    return (
      <main className="page student-page post-detail-page">
        <button className="back" onClick={() => setView("feed")}>
          ← Back to community
        </button>
        <div className="post-detail-layout">
          <section>
            <article className="post detail-post">
              <div className="post-author">
                <Avatar initials="ZA" color="amber" />
                <div>
                  <strong>Zainab A.</strong>
                  <span>
                    2 hours ago · <em>Mathematics</em>
                  </span>
                </div>
                <button>
                  <Icon name="more" />
                </button>
              </div>
              <span className="question-label">Question</span>
              <h3>
                Can someone explain why we change the sign when moving a term across the equals
                sign?
              </h3>
              <p>
                I understand the steps, but I want to know what is actually happening to the
                equation.
              </p>
              <div className="formula-card">
                <span>2x + 5 = 13</span>
                <span>2x = 13 − 5</span>
                <span>x = 4</span>
              </div>
              <div className="post-actions">
                <button className={helpful ? "liked" : ""} onClick={() => setHelpful(!helpful)}>
                  <Icon name="heart" size={18} /> {helpful ? 25 : 24} Helpful
                </button>
                <button>
                  <Icon name="message" size={18} /> 8 replies
                </button>
              </div>
            </article>
            <div className="reply-heading">
              <h2>8 replies</h2>
              <span>Oldest first</span>
            </div>
            <article className="reply-card accepted-reply">
              <span className="accepted-marker">
                <Icon name="check" size={14} /> Accepted answer
              </span>
              <div className="post-author">
                <Avatar initials="DO" color="green" />
                <div>
                  <strong>David O.</strong>
                  <span>1 hour ago</span>
                </div>
              </div>
              <p>
                We are not really “moving” the 5. We subtract 5 from both sides to keep the equation
                balanced. That is why it appears as −5 on the right.
              </p>
              <button className="reply-helpful">
                <Icon name="heart" size={16} /> 16 Helpful
              </button>
            </article>
            <article className="reply-card">
              <div className="post-author">
                <Avatar initials="KE" />
                <div>
                  <strong>Kelechi E.</strong>
                  <span>38 minutes ago</span>
                </div>
              </div>
              <p>
                Think of the equals sign like a balanced scale. Whatever you do on one side must
                happen on the other.
              </p>
              <button className="reply-helpful">
                <Icon name="heart" size={16} /> 7 Helpful
              </button>
            </article>
            {postedReply && (
              <article className="reply-card sending-reply">
                <div className="post-author">
                  <Avatar initials="AO" />
                  <div>
                    <strong>Abdul O.</strong>
                    <span>Sending…</span>
                  </div>
                </div>
                <p>{reply}</p>
              </article>
            )}
          </section>
          <aside className="reply-composer">
            <p className="eyebrow">Join the discussion</p>
            <h3>Write a helpful reply.</h3>
            <textarea
              value={reply}
              onChange={(event) => setReply(event.target.value)}
              placeholder="Explain it in your own words…"
            />
            <div>
              <button className="attach-button">
                <Icon name="plus" size={17} /> Add image
              </button>
              <button
                className="primary-button"
                disabled={!reply.trim()}
                onClick={() => setPostedReply(true)}
              >
                Send reply <Icon name="arrow" size={17} />
              </button>
            </div>
          </aside>
        </div>
      </main>
    );
  }
  return (
    <main className="page student-page community-page">
      <section className="community-head">
        <div>
          <p className="eyebrow">Student community</p>
          <h1>Learn out loud.</h1>
          <p>Ask questions, share ideas and help someone else understand.</p>
        </div>
        <button className="primary-button" onClick={() => setView("create")}>
          <Icon name="plus" size={18} /> Create post
        </button>
      </section>
      <div className="feed-layout">
        <section className="feed">
          <div className="filter-row">
            <button className="active">For you</button>
            <button>Mathematics</button>
            <button>Physics</button>
            <button>Chemistry</button>
          </div>
          <article className="post clickable-post" onClick={() => setView("detail")}>
            <div className="post-author">
              <Avatar initials="ZA" color="amber" />
              <div>
                <strong>Zainab A.</strong>
                <span>
                  2 hours ago · <em>Mathematics</em>
                </span>
              </div>
              <button>
                <Icon name="more" />
              </button>
            </div>
            <span className="question-label">Question</span>
            <h3>
              Can someone explain why we change the sign when moving a term across the equals sign?
            </h3>
            <p>
              I understand the steps, but I want to know what is actually happening to the equation.
            </p>
            <div className="formula-card">
              <span>2x + 5 = 13</span>
              <span>2x = 13 − 5</span>
              <span>x = 4</span>
            </div>
            <div className="post-actions">
              <button
                className={helpful ? "liked" : ""}
                onClick={(event) => {
                  event.stopPropagation();
                  setHelpful(!helpful);
                }}
              >
                <Icon name="heart" size={18} /> {helpful ? 25 : 24} Helpful
              </button>
              <button>
                <Icon name="message" size={18} /> 8 replies
              </button>
              <span className="accepted">
                <Icon name="check" size={14} /> Answer accepted
              </span>
            </div>
          </article>
          <article className="post compact-post">
            <div className="post-author">
              <Avatar initials="KE" color="green" />
              <div>
                <strong>Kelechi E.</strong>
                <span>
                  5 hours ago · <em>Physics</em>
                </span>
              </div>
              <button>
                <Icon name="more" />
              </button>
            </div>
            <h3>Quick memory trick for the electromagnetic spectrum</h3>
            <p>
              Radio Men Invented Very Unusual X-ray Guns — Radio, Microwave, Infrared, Visible, UV,
              X-ray, Gamma.
            </p>
            <div className="post-actions">
              <button>
                <Icon name="heart" size={18} /> 41 Helpful
              </button>
              <button>
                <Icon name="message" size={18} /> 6 replies
              </button>
            </div>
          </article>
        </section>
        <aside className="community-aside">
          <p className="eyebrow">Trending this week</p>
          {["Quadratic equations", "Organic chemistry", "Waves & sound"].map((tag, i) => (
            <button key={tag}>
              <span>0{i + 1}</span>
              <strong>{tag}</strong>
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </aside>
      </div>
    </main>
  );
}

const examQuestions = [
  {
    subject: "Mathematics",
    text: "If 2x² − 7x + 3 = 0, what are the possible values of x?",
    options: ["x = 3 or ½", "x = −3 or ½", "x = 3 or −½", "x = 2 or 3"],
  },
  {
    subject: "Physics",
    text: "Which quantity remains constant when a wave passes from one medium into another?",
    options: ["Speed", "Wavelength", "Frequency", "Amplitude"],
  },
  {
    subject: "Chemistry",
    text: "What is the oxidation number of sulphur in H₂SO₄?",
    options: ["+2", "+4", "+6", "−2"],
  },
  {
    subject: "English",
    text: "Choose the option that best completes the sentence: Neither the teacher nor the students ___ ready.",
    options: ["was", "is", "were", "has been"],
  },
  {
    subject: "Mathematics",
    text: "A bag contains 3 red and 5 blue balls. What is the probability of selecting a red ball?",
    options: ["⅜", "⅝", "⅓", "½"],
  },
];

function Exam({ onExit }: { onExit: () => void }) {
  const [stage, setStage] = useState<"start" | "runner" | "review" | "result">("start");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [navigator, setNavigator] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const answeredCount = Object.keys(answers).length;

  if (stage === "start") {
    return (
      <main className="exam-start">
        <header className="exam-brand">
          <Logo />
          <button onClick={onExit}>Save & exit</button>
        </header>
        <section className="exam-intro">
          <div className="exam-intro-art">
            <span className="exam-number">50</span>
            <div className="exam-orbit-ring one" />
            <div className="exam-orbit-ring two" />
            <i>60 min</i>
          </div>
          <div>
            <p className="eyebrow">Academic Challenge 2025</p>
            <h1>
              JAMB Preparation
              <br />
              Mock Examination
            </h1>
            <p className="exam-lead">
              You’re ready for this. Find a quiet place, check your connection and take your time.
            </p>
            <div className="exam-facts">
              <span>
                <Icon name="test" /> <strong>50 questions</strong>
                <small>One at a time</small>
              </span>
              <span>
                <Icon name="clock" /> <strong>60 minutes</strong>
                <small>Auto-submit at zero</small>
              </span>
            </div>
            <div className="instruction-list">
              <h3>Before you begin</h3>
              {[
                "Your answers save automatically as you go.",
                "You can move back and change any answer.",
                "Please stay on the test screen until you submit.",
              ].map((text, index) => (
                <p key={text}>
                  <span>0{index + 1}</span>
                  {text}
                </p>
              ))}
            </div>
            <button className="primary-button exam-start-button" onClick={() => setStage("runner")}>
              Start examination <Icon name="arrow" />
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (stage === "result") {
    return (
      <main className="result-page">
        <Logo />
        <section className="result-card">
          <p className="eyebrow">Examination submitted</p>
          <h1>Well done, Abdul.</h1>
          <p className="result-message">
            Hoory! Thank you for taking the 3 days Academic Challenge 2025. Your result will be
            available in 24 hours. You can now return to your dashboard.
          </p>
          <div className="result-stats">
            <span><strong>42</strong><small>Answered</small></span>
            <span><strong>8</strong><small>Unanswered</small></span>
            <span><strong>48:16</strong><small>Time used</small></span>
          </div>
          <div className="result-social">
            <p className="eyebrow">Follow us on</p>
            <div>
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Follow StemHub on ${s.label}`}>
                  <svg width="19" height="19" viewBox="0 0 24 24"
                    fill={s.filled ? "currentColor" : "none"} stroke={s.filled ? "none" : "currentColor"}
                    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <button className="primary-button" onClick={onExit}>
            Return to dashboard <Icon name="arrow" />
          </button>
        </section>
      </main>
    );
  }

  if (stage === "review") {
    return (
      <main className="review-page">
        <header className="exam-topbar">
          <Logo />
          <div className="timer">
            <Icon name="clock" size={17} />
            <span>38:21</span>
          </div>
        </header>
        <section className="review-content">
          <p className="eyebrow">Almost there</p>
          <h1>Review your answers.</h1>
          <p>
            You’ve answered <strong>{answeredCount} of 50</strong> questions. Check any unanswered
            questions before submitting.
          </p>
          <div className="review-summary">
            <span className="answered-summary">
              <strong>{answeredCount}</strong>Answered
            </span>
            <span>
              <strong>{50 - answeredCount}</strong>Unanswered
            </span>
          </div>
          <div className="review-grid">
            {Array.from({ length: 50 }, (_, index) => (
              <button
                className={answers[index] !== undefined ? "answered" : ""}
                key={index}
                onClick={() => {
                  setCurrent(Math.min(index, examQuestions.length - 1));
                  setStage("runner");
                }}
              >
                {index + 1}
                <small>{answers[index] !== undefined ? "Answered" : "Not answered"}</small>
              </button>
            ))}
          </div>
          <div className="review-footer">
            <button className="secondary-button" onClick={() => setStage("runner")}>
              Continue test
            </button>
            <button className="primary-button" onClick={() => setConfirm(true)}>
              Submit examination <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>
        {confirm && (
          <div className="modal-backdrop">
            <div className="confirm-modal">
              <span className="modal-icon">
                <Icon name="test" />
              </span>
              <p className="eyebrow">Final step</p>
              <h2>Submit your examination?</h2>
              <p>
                You will not be able to change your answers after submission. You still have{" "}
                {50 - answeredCount} unanswered questions.
              </p>
              <div>
                <button className="secondary-button" onClick={() => setConfirm(false)}>
                  Keep reviewing
                </button>
                <button className="primary-button" onClick={() => setStage("result")}>
                  Yes, submit
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  const question = examQuestions[current];
  return (
    <main className="exam-runner">
      <header className="exam-topbar">
        <Logo />
        <div className="exam-title">
          <strong>JAMB Preparation Mock</strong>
          <small>{question.subject}</small>
        </div>
        <div className="save-state">
          <span>
            <Icon name="check" size={14} /> Saved
          </span>
          <div className="timer">
            <Icon name="clock" size={17} />
            <span>38:21</span>
          </div>
        </div>
      </header>
      <div className="exam-progress">
        <i style={{ width: `${((current + 1) / 50) * 100}%` }} />
      </div>
      <div className="runner-layout">
        <section className="question-panel">
          <div className="question-meta">
            <span>Question {current + 1} of 50</span>
            <em>{question.subject}</em>
          </div>
          <h1>{question.text}</h1>
          <div className="option-list">
            {question.options.map((option, index) => (
              <button
                className={answers[current] === index ? "selected" : ""}
                onClick={() => setAnswers({ ...answers, [current]: index })}
                key={option}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                <strong>{option}</strong>
                <i>{answers[current] === index && <Icon name="check" size={16} />}</i>
              </button>
            ))}
          </div>
          <div className="runner-actions">
            <button
              className="secondary-button"
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
            >
              ← Previous
            </button>
            <button className="navigator-button" onClick={() => setNavigator(!navigator)}>
              <Icon name="test" size={17} /> Questions
            </button>
            <button
              className="primary-button"
              onClick={() =>
                current === examQuestions.length - 1 ? setStage("review") : setCurrent(current + 1)
              }
            >
              {current === examQuestions.length - 1 ? "Review & submit" : "Next question"}{" "}
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>
        <aside className={navigator ? "question-navigator open" : "question-navigator"}>
          <div className="navigator-head">
            <div>
              <p className="eyebrow">Your progress</p>
              <h2>Questions</h2>
            </div>
            <button onClick={() => setNavigator(false)}>×</button>
          </div>
          <div className="navigator-key">
            <span>
              <i className="answered" />
              Answered
            </span>
            <span>
              <i />
              Unanswered
            </span>
          </div>
          <div className="number-grid">
            {Array.from({ length: 50 }, (_, index) => (
              <button
                className={`${index === current ? "current" : ""} ${answers[index] !== undefined ? "answered" : ""}`}
                onClick={() => {
                  if (index < examQuestions.length) setCurrent(index);
                  setNavigator(false);
                }}
                key={index}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <button className="secondary-button review-link" onClick={() => setStage("review")}>
            Review all answers <Icon name="arrow" size={16} />
          </button>
        </aside>
      </div>
    </main>
  );
}

function Notifications() {
  const items = [
    [
      "test",
      "Your mock examination is available now",
      "Start before 6:00 PM today",
      "Just now",
      "purple",
    ],
    [
      "book",
      "Mathematics class starts in 1 hour",
      "Quadratic equations · 4:00 PM WAT",
      "12 min ago",
      "green",
    ],
    [
      "message",
      "David replied to your question",
      "“Think of the equals sign like a balanced…”",
      "1 hour ago",
      "amber",
    ],
    ["check", "Your result is ready", "Physics weekly practice · 78%", "Yesterday", "blue"],
  ] as const;
  return (
    <main className="page student-page notifications-page">
      <section className="simple-page-head">
        <div>
          <p className="eyebrow">Stay in the loop</p>
          <h1>Notifications</h1>
          <p>Class reminders, replies and results—all in one place.</p>
        </div>
        <button>Mark all as read</button>
      </section>
      <div className="notification-list">
        <p className="eyebrow">New</p>
        {items.map(([icon, title, detail, time, color], index) => (
          <button
            className={index < 3 ? "notification-row unread" : "notification-row"}
            key={title}
          >
            <span className={`notification-icon ${color}`}>
              <Icon name={icon} />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
            <time>{time}</time>
            <Icon name="arrow" size={17} />
          </button>
        ))}
      </div>
    </main>
  );
}

function Profile({ onAdmin }: { onAdmin: () => void }) {
  const [editing, setEditing] = useState(false);
  return (
    <main className="page student-page profile-page">
      <section className="profile-hero">
        <div className="large-avatar">AO</div>
        <div>
          <p className="eyebrow">Student profile</p>
          <h1>Abdul Okafor</h1>
          <p>King’s College Lagos · SS3</p>
        </div>
        <button className="secondary-button" onClick={() => setEditing(!editing)}>
          {editing ? "Save changes" : "Edit profile"}
        </button>
      </section>
      <div className="profile-layout">
        <section className="profile-panel">
          <div className="section-title">
            <div>
              <span className="index">01</span>
              <h2>Personal details</h2>
            </div>
          </div>
          {[
            ["Full name", "Abdul Okafor"],
            ["Email address", "abdul.okafor@example.com"],
            ["Phone number", "0803 123 4567"],
            ["Class level", "SS3"],
          ].map(([label, value]) => (
            <label className="profile-field" key={label}>
              <span>{label}</span>
              <input defaultValue={value} readOnly={!editing} />
            </label>
          ))}
          <button className="password-link">
            Change password <Icon name="arrow" size={16} />
          </button>
        </section>
        <aside>
          <article className="profile-stat-card">
            <p className="eyebrow">Community activity</p>
            <div>
              <span>
                <strong>12</strong>Posts
              </span>
              <span>
                <strong>4</strong>Replies
              </span>
              <span>
                <strong>28</strong>Helpful
              </span>
            </div>
          </article>
          <article className="profile-stat-card">
            <p className="eyebrow">Learning progress</p>
            <h3>Academic Challenge 2025</h3>
            <div className="profile-progress">
              <i />
            </div>
            <span className="progress-label">4 of 6 classes attended</span>
          </article>
          <button className="admin-demo-link" onClick={onAdmin}>
            Open StemHub admin demo <Icon name="arrow" size={16} />
          </button>
        </aside>
      </div>
    </main>
  );
}

function Admin({ onStudent }: { onStudent: () => void }) {
  const [active, setActive] = useState("Overview");
  const [menu, setMenu] = useState(false);
  return (
    <div className="admin-shell">
      <aside className={menu ? "admin-sidebar open" : "admin-sidebar"}>
        <Logo />
        <div className="admin-label">Workspace</div>
        <nav>
          {adminNav.map((item) => (
            <button
              className={active === item.label ? "active" : ""}
              onClick={() => {
                setActive(item.label);
                setMenu(false);
              }}
              key={item.label}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === "Community" && <em>7</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button>
            <Icon name="settings" size={19} /> Settings
          </button>
          <button className="admin-user" onClick={onStudent}>
            <Avatar initials="MO" color="green" />
            <span>
              <strong>Mariam O.</strong>
              <small>Administrator</small>
            </span>
            <Icon name="more" size={18} />
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <button className="mobile-menu" onClick={() => setMenu(!menu)}>
            <Icon name="menu" />
          </button>
          <div>
            <p className="eyebrow">Tuesday, 17 December</p>
            <h1>{active}</h1>
          </div>
          <div className="admin-actions">
            <label>
              <Icon name="search" size={18} />
              <input placeholder="Search anything" />
            </label>
            <button className="icon-button notification">
              <Icon name="bell" />
              <span>3</span>
            </button>
            <button className="primary-button">
              <Icon name="plus" size={18} /> Quick add
            </button>
          </div>
        </header>
        {active === "Overview" ? <AdminOverview /> : <AdminTable title={active} />}
      </main>
    </div>
  );
}

function AdminOverview() {
  return (
    <>
      <section className="metric-grid">
        {[
          ["Students", "1,284", "+12.5%", "users", "green"],
          ["Active schools", "42", "+3 this month", "school", "purple"],
          ["Attendance rate", "86%", "+4.2%", "check", "amber"],
          ["Test completion", "68%", "412 of 608", "test", "blue"],
        ].map(([label, value, note, icon, color]) => (
          <article className="metric-card" key={label}>
            <div>
              <span className={`metric-icon ${color}`}>
                <Icon name={icon as IconName} />
              </span>
              <em>{note}</em>
            </div>
            <p>{label}</p>
            <strong>{value}</strong>
            <div className="metric-line">
              <i style={{ width: label === "Students" ? "78%" : value }} />
            </div>
          </article>
        ))}
      </section>
      <div className="admin-content-grid">
        <section className="admin-panel upcoming-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Next up</p>
              <h2>Upcoming class</h2>
            </div>
            <button>
              View all <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="next-class">
            <div className="date-block">
              <strong>18</strong>
              <span>DEC</span>
            </div>
            <div>
              <span className="live-pill">Tomorrow · 4:00 PM WAT</span>
              <h3>Mathematics: Quadratic equations</h3>
              <p>Academic Challenge 2025 · 90 minutes</p>
              <div className="class-admin-meta">
                <span>
                  <Icon name="users" size={16} /> 608 students
                </span>
                <span>
                  <Icon name="check" size={16} /> Zoom link scheduled
                </span>
              </div>
            </div>
            <button className="round-arrow">
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>
        <section className="admin-panel activity-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Last 7 days</p>
              <h2>Attendance</h2>
            </div>
            <strong>86.4%</strong>
          </div>
          <div className="chart">
            {[48, 62, 55, 75, 67, 88, 82].map((h, i) => (
              <span key={i}>
                <i style={{ height: `${h}%` }} />
                <small>{["M", "T", "W", "T", "F", "S", "S"][i]}</small>
              </span>
            ))}
          </div>
        </section>
      </div>
      <section className="admin-panel registration-panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Today</p>
            <h2>Recent registrations</h2>
          </div>
          <button>
            View all students <Icon name="arrow" size={16} />
          </button>
        </div>
        <div className="admin-table">
          <div className="table-row table-head">
            <span>Student</span>
            <span>School</span>
            <span>Event</span>
            <span>Registered</span>
            <span>Status</span>
            <span />
          </div>
          {[
            [
              "David Okafor",
              "DO",
              "King’s College Lagos",
              "Academic Challenge 2025",
              "4 min ago",
              "green",
            ],
            [
              "Fatima Bello",
              "FB",
              "Queens College",
              "Academic Challenge 2025",
              "18 min ago",
              "purple",
            ],
            ["Samuel Adeyemi", "SA", "Grange School", "Holiday STEM Camp", "32 min ago", "amber"],
          ].map(([name, initials, school, event, time, color]) => (
            <div className="table-row" key={name}>
              <span className="student-cell">
                <Avatar initials={initials} color={color} />
                <strong>{name}</strong>
              </span>
              <span>{school}</span>
              <span>{event}</span>
              <span>{time}</span>
              <span>
                <em className="active-pill">Active</em>
              </span>
              <button>
                <Icon name="more" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AdminTable({ title }: { title: string }) {
  return (
    <section className="admin-panel generic-panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Manage workspace</p>
          <h2>{title}</h2>
        </div>
        <button className="primary-button">
          <Icon name="plus" size={18} /> Add {title.toLowerCase()}
        </button>
      </div>
      <div className="empty-illustration">
        <span>
          <Icon
            name={title === "Schools" ? "school" : title === "Tests" ? "test" : "chart"}
            size={34}
          />
        </span>
        <h3>{title} workspace</h3>
        <p>Search, filter and manage all {title.toLowerCase()} from this focused view.</p>
        <button className="secondary-button">
          Create new <Icon name="arrow" size={17} />
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState<"student" | "admin">("student");
  const [section, setSection] = useState("Home");
  const [onboarded, setOnboarded] = useState(false);

  if (!onboarded) return <Onboarding onComplete={() => { setOnboarded(true); setSection("Home"); }} />;
  if (mode === "admin") return <Admin onStudent={() => setMode("student")} />;
  const openClass = () => setSection("Class");
  if (section === "Exam") return <Exam onExit={() => setSection("Home")} />;
  return (
    <div className="student-shell">
      <StudentHeader section={section} onSection={setSection} />
      {section === "Home" && (
        <Dashboard
          onEvent={() => setSection("My Events")}
          onClass={openClass}
          onTest={() => setSection("Exam")}
        />
      )}
      {section === "My Events" && <EventsPage onClass={openClass} />}
      {section === "Class" && <ClassDetail onBack={() => setSection("My Events")} />}
      {section === "Community" && <Community />}
      {section === "Notifications" && <Notifications />}
      {section === "Profile" && <Profile onAdmin={() => setMode("admin")} />}
      <nav className="mobile-nav">
        {[
          ["Home", "home"],
          ["My Events", "calendar"],
          ["Community", "users"],
        ].map(([label, icon]) => (
          <button
            className={section === label ? "active" : ""}
            onClick={() => setSection(label)}
            key={label}
          >
            <Icon name={icon as IconName} size={20} />
            <span>{label === "My Events" ? "Events" : label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
