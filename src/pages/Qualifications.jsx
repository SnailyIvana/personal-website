const RESUME_VIEW = 'https://drive.google.com/file/d/11KVm43ObDGnbCEFM2LWKy_4-BfM58svu/view';
const RESUME_EMBED = 'https://drive.google.com/file/d/11KVm43ObDGnbCEFM2LWKy_4-BfM58svu/preview';

const SPOKEN_LANGUAGES = ['English (native)', 'Cantonese (fluent)', 'Mandarin (fluent)', 'Spanish (beginner)'];
const SOFT_SKILLS = ['Communication', 'Collaboration', 'Teamwork', 'Mentorship', 'Working independently', 'Documentation', 'Attention to detail'];
const PROGRAMMING = ['Python', 'C++', 'C#', 'Java', 'Haskell', 'KQL', '.NET 8', 'ASP.NET Core', 'WPF', 'LaTeX', 'SQL', 'HTML', 'CSS', 'React', 'JavaScript', 'Node.js', 'Express'];
const TOOLS = ['Azure Application Insights', 'Azure DevOps', 'Azure Test Plans', 'Git', 'GitHub', 'VS Code', 'Visual Studio', 'Claude Code', 'Google Workspace', 'Canva', 'CI/CD', 'Docker', 'PostgreSQL', 'JDBC', 'Jira'];

function SkillGroup({ label, items }) {
  return (
    <>
      <h3 className="label">{label}</h3>
      <ul className="chips">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </>
  );
}

export default function Qualifications() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="eyebrow">Qualifications</p>
        <h1>Education &amp; skills</h1>
        <p className="lead">
          As a Computer Science student, my achievements are backed by a 4.0 GPA and a place on the Dean's
          Honor Roll. My software engineering internship taught me to work end to end independently and to ramp
          up quickly on unfamiliar codebases and languages.
        </p>
        <p className="lead">
          I'm especially interested in Cybersecurity because of how critical it is for people living under
          oppressive authoritarian rule in the digital age, especially with the rise of AI.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href={RESUME_VIEW}>Open resume</a>
          <a className="btn" href="https://www.linkedin.com/in/ivanalau/">LinkedIn</a>
        </div>
      </section>

      <div className="qual-layout">
        <div className="qual-cards">
          <article className="card">
            <h2>Education</h2>
            <h3>Texas A&amp;M University</h3>
            <p className="meta">College Station, TX · August 2024 – May 2028</p>
            <p>Bachelor of Science in Computer Science, minor in Cybersecurity</p>
            <div className="stat-row">
              <span className="stat">GPA 4.00</span>
              <span className="stat">Dean's Honor Roll</span>
            </div>
          </article>

          <article className="card">
            <h2>Languages &amp; soft skills</h2>
            <SkillGroup label="Spoken languages" items={SPOKEN_LANGUAGES} />
            <SkillGroup label="Soft skills" items={SOFT_SKILLS} />
          </article>

          <article className="card span-2">
            <h2>Technical skills</h2>
            <SkillGroup label="Programming languages & frameworks" items={PROGRAMMING} />
            <SkillGroup label="Tools & platforms" items={TOOLS} />
          </article>
        </div>

        <section className="card resume-card">
          <h2>Resume</h2>
          <iframe src={RESUME_EMBED} title="Ivana Lau's resume" loading="lazy" allow="autoplay" />
        </section>
      </div>
    </main>
  );
}
