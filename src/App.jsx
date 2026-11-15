import {
  profile, stats, skills, jobs, projects, education,
} from "./data.js";

const Tags = ({ items }) => (
  <div className="tags">
    {items.map((t) => (
      <span className="tag" key={t}>{t}</span>
    ))}
  </div>
);

function Navbar() {
  const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
  return (
    <nav>
      <div className="w">
        <b>Vaishnavi D.</b>
        <div>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" id="about">
      <div className="w">
        <div className="hi">Hi, I’m</div>
        <h1>
          {profile.name},<br />
          <span>{profile.headline}</span>
        </h1>
        <p className="lead">{profile.summary}</p>
        <div className="btns">
          <a className="btn p" href="#projects">View projects</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
        <div className="stats">
          {stats.map(([value, label]) => (
            <div className="stat" key={label}>
              <b>{value}</b>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="w">
        <h2>Skills</h2>
        <div className="focus">
          <div className="card hl">
            <h3>📱 React Native</h3>
            <p>Designed and developed React Native CLI apps, including RozFlow and Saraswati Electricals, with AI assistants and secure APIs behind them.</p>
          </div>
          <div className="card hl">
            <h3>⚛️ React JS</h3>
            <p>Responsive, cross-browser interfaces with JavaScript, HTML5 and CSS3, backed by REST APIs and role-based access.</p>
          </div>
        </div>
        <div className="grid">
          {skills.map(([title, items]) => (
            <div className="card" key={title}>
              <h3>{title}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="w">
        <h2>Experience</h2>
        <div className="tl">
          {jobs.map((j) => (
            <div className="job" key={j.role + j.company}>
              <h3>{j.role}</h3>
              <div className="m">{j.company} · {j.date}</div>
              <ul>
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <div className="w">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <div className={`card ${p.reactNative ? "hl" : ""}`} key={p.name}>
              {p.reactNative && <div className="pk">React Native</div>}
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <Tags items={p.stack} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <div className="w">
        <h2>Education & Certifications</h2>
        <div className="grid">
          <div className="card">
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
          </div>
          <div className="card">
            <h3>Certifications</h3>
            <ul>
              {education.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>Languages</h3>
            <p>{education.languages}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <div className="w">
        <h2>Contact</h2>
        <div className="contact">
          <a href={`mailto:${profile.email}`}>✉️ {profile.email}</a>
          <a href={profile.phoneLink}>📞 {profile.phone}</a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">💼 LinkedIn</a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">💻 GitHub</a>
          )}
          <a href="#about">📍 {profile.location}</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <div className="foot">© 2026 {profile.fullName}</div>
    </>
  );
}
