import { Link } from 'react-router-dom';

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
    </main>
  );
}
