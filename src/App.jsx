import { profile, skills, jobs, projects, education } from "./data.js";

const Section = ({ id, n, title, children }) => (
  <section id={id}>
    <div className="w">
      <div className="label">{n} / {title}</div>
      {children}
    </div>
  </section>
);

export default function App() {
  const links = [["Experience", "experience"], ["Work", "work"], ["Skills", "skills"], ["Contact", "contact"]];
  return (
    <>
      <nav>
        <div className="w">
          <a className="logo" href="#top">VD</a>
          <div>
            {links.map(([t, id]) => (
              <a key={id} href={`#${id}`}>{t}</a>
            ))}
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="w">
          <div className="label">{profile.location}</div>
          <h1>{profile.fullName}</h1>
          <p className="big">
            I build <em>React Native</em> and <em>React JS</em> apps, the Laravel and Node.js backends behind them, and the AI assistants that plug into them.
          </p>
          <p className="sub">{profile.summary}</p>
          <p className="cta">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </header>

      <Section id="experience" n="01" title="Experience">
        {jobs.map((j) => (
          <div className="row" key={j.role + j.company}>
            <div className="side">{j.date}</div>
            <div>
              <h3>{j.role}</h3>
              <div className="meta">{j.company}</div>
              <ul>
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </Section>

      <Section id="work" n="02" title="Selected work">
        {projects.map((p) => (
          <div className="row" key={p.name}>
            <div className="side">{p.reactNative ? "React Native" : "Web / AI"}</div>
            <div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="meta">{p.stack.join(" · ")}</div>
            </div>
          </div>
        ))}
      </Section>

      <Section id="skills" n="03" title="Skills">
        {skills.map(([title, items]) => (
          <div className="row" key={title}>
            <div className="side">{title}</div>
            <p className="inline">{items.join(", ")}</p>
          </div>
        ))}
      </Section>

      <Section id="education" n="04" title="Education">
        <div className="row">
          <div className="side">2023</div>
          <div>
            <h3>{education.degree}</h3>
            <div className="meta">{education.school}</div>
          </div>
        </div>
        <div className="row">
          <div className="side">Certificates</div>
          <ul>
            {education.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="row">
          <div className="side">Languages</div>
          <p className="inline">{education.languages}</p>
        </div>
      </Section>

      <Section id="contact" n="05" title="Contact">
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="links">
          <a href={profile.phoneLink}>{profile.phone}</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      </Section>

      <div className="foot">{profile.fullName} · {new Date().getFullYear()}</div>
    </>
  );
}
