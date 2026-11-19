import { Link } from 'react-router-dom';

const ROLES = [
  {
    title: 'Undergraduate Teaching Assistant · CSCE 120',
    description:
      'Helping students learn C++ program design, problem solving, and fundamental computational thinking in a class that can feel confusing at first.',
  },
  {
    title: 'Math Grader · MATH 251',
    description:
      'Giving constructive feedback on multivariable calculus quizzes and exams so students understand their mistakes.',
  },
];

export default function Home() {
  return (
    <main className="page">
      {/* Intro */}
      <section className="hero">
        <div>
          <p className="eyebrow">Computer Science · Texas A&amp;M University</p>
          <h1>
            Hi, I'm <span className="highlight">Ivana Lau</span>.
          </h1>
          <p className="lead">
            I'm a junior Computer Science student at Texas A&amp;M University with a passion for
            Cybersecurity, which is also my minor. This site showcases my projects, skills, and the
            activities I care about.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/portfolio">View my projects</Link>
            <Link className="btn" to="/qualifications">Resume &amp; skills</Link>
          </div>
        </div>
        <img
          className="hero-photo"
          src="images/web/portrait.jpg"
          alt="Portrait of Ivana Lau"
          width="1200"
          height="1600"
        />
      </section>

      {/* More about me */}
      <section className="section split">
        <div className="card">
          <p className="eyebrow">About me</p>
          <h2>I like helping people learn</h2>
          <p>
            I enjoy helping people, and that ties deeply into why I chose Computer Science: it uses
            technology to help people accomplish a variety of tasks and make their lives easier and better.
          </p>
          <ul className="highlights">
            {ROLES.map((role) => (
              <li key={role.title}>
                <strong>{role.title}</strong>
                <span>{role.description}</span>
              </li>
            ))}
          </ul>
        </div>
        <img
          className="split-photo"
          src="images/web/ta-group.jpg"
          alt="Ivana with fellow students in a classroom"
          width="1400"
          height="1050"
          loading="lazy"
        />
      </section>
    </main>
  );
}
