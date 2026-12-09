import {
  profile,
  stats,
  skills,
  jobs,
  projects,
  education
} from "./data.js";

const links = [
  ["Work", "work"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Contact", "contact"],
];

const Section = ({ id, number, title, subtitle, children }) => (
  <section id={id} className="section">
    <div className="container">
      <div className="section-heading">
        <span className="eyebrow">{number} / {title}</span>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  </section>
);

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="logo">VD.</a>

          <div className="nav-links">
            {links.map(([title, id]) => (
              <a href={`#${id}`} key={id}>{title}</a>
            ))}
          </div>

          <a className="nav-cta" href={`mailto:${profile.email}`}>
            Let's talk <span>↗</span>
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <header className="hero container" id="top">
          <div className="hero-top">
            <span className="eyebrow">
              {profile.location} · Software Developer
            </span>
            <span className="availability">
              <span className="availability-dot" />
              Open to opportunities
            </span>
          </div>

          <h1>
            Building digital
            <br />
            experiences that
            <br />
            <span className="accent">make an impact.</span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-description">
              <p className="hero-intro">
                Hi, I'm <strong>{profile.fullName}</strong>.
              </p>
              <p className="hero-summary">
                {profile.summary}
              </p>
              <p className="hero-summary">
                I build modern applications using React, React Native,
                Laravel and Node.js, combining thoughtful interfaces
                with reliable backend systems.
              </p>

              <div className="hero-actions">
                <a href="#work" className="btn-primary">
                  Explore my work <span>↗</span>
                </a>
                <a href={`mailto:${profile.email}`} className="btn-secondary">
                  Get in touch
                </a>
              </div>
            </div>

            <div className="hero-index">
              <span>BASED IN</span>
              <strong>{profile.location}</strong>
              <span>FOCUS</span>
              <strong>Full-stack development</strong>
              <span>BUILDING WITH</span>
              <strong>React · Laravel · Node.js</strong>
            </div>
          </div>

          <div className="scroll-note">
            <span>SCROLL TO EXPLORE</span>
            <span>↓</span>
          </div>
        </header>

        <section className="stats-section">
          <div className="container stats-grid">
            {stats.map(([value, label]) => (
              <div className="stat-item" key={label}>
                <h3>{value}</h3>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </section>


        {/* WORK */}
        <Section
          id="work"
          number="01"
          title="Selected work"
          subtitle="A selection of applications, systems and products I've helped build."
        >
          <div className="project-list">
            {projects.map((p, index) => (
              <article className="project" key={p.name}>
                <div className="project-number">
                  0{index + 1}
                </div>

                <div className="project-content">
                  <div className="project-topline">
                    <span>
                      {p.reactNative ? "MOBILE APPLICATION" : "WEB / SOFTWARE"}
                    </span>
                    <span>PROJECT {index + 1}</span>
                  </div>

                  <h3>{p.name}</h3>
                  <p className="project-description">{p.desc}</p>

                  <div className="tech-list">
                    {p.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-arrow">↗</div>
              </article>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section
          id="experience"
          number="02"
          title="Experience"
          subtitle="My professional journey and the teams I've worked with."
        >
          <div className="experience-list">
            {jobs.map((job, index) => (
              <article className="experience-item" key={job.role + job.company}>
                <div className="experience-date">{job.date}</div>

                <div className="experience-content">
                  <span className="experience-index">
                    EXPERIENCE 0{index + 1}
                  </span>
                  <h3>{job.role}</h3>
                  <div className="company">{job.company}</div>

                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* SKILLS */}
        <Section
          id="skills"
          number="03"
          title="Technical expertise"
          subtitle="Technologies and tools I use to turn ideas into working products."
        >
          <div className="skills-grid">
            {skills.map(([title, items], index) => (
              <div className="skill-card" key={title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section
          id="education"
          number="04"
          title="Education"
          subtitle="Academic background and continuous learning."
        >
          <div className="education-item">
            <span className="education-date">2023</span>
            <div>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
            </div>
          </div>

          <div className="education-item">
            <span className="education-date">CERTIFICATIONS</span>
            <div>
              <ul>
                {education.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="education-item">
            <span className="education-date">LANGUAGES</span>
            <div>
              <p>{education.languages}</p>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <div className="container">
            <span className="eyebrow">05 / GET IN TOUCH</span>

            <h2>
              Have an interesting
              <br />
              project in mind?
              <br />
              <span>Let's talk.</span>
            </h2>

            <p>
              I'm always interested in discussing software,
              new ideas and opportunities to build something meaningful.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="contact-email"
            >
              {profile.email} ↗
            </a>

            <div className="social-links">
              <a href={profile.phoneLink}>Phone ↗</a>

              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              )}

              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#top" className="logo">VD.</a>
          <span>Designed & built with care.</span>
          <span>
            © {new Date().getFullYear()} {profile.fullName}
          </span>
        </div>
      </footer>
    </>
  );
}
