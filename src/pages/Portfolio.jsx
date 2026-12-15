const PROJECTS = [
  {
    title: 'Taelung Tea',
    image: 'images/taelung-tea.jpg',
    imageAlt: 'Taelung Tea customer kiosk menu with search, translate, and high-contrast controls',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Jira'],
    description:
      'A full-stack, web-based point-of-sale system for a bubble tea shop, built for Foundations of Software Engineering. Its kiosk, cashier, and manager views share one cloud PostgreSQL database.',
    bullets: [
      'Led a 4-person team as project manager across 3 sprints: planned sprints, ran meetings, tracked user stories, and turned user feedback into new user stories.',
      "Built the kiosk's search, cart, and checkout flow to WCAG 2.1, with a high-contrast mode and Google Translate.",
      'Extended the Express order API to check each order against recipe-level inventory inside a database transaction.',
    ],
    links: [
      { label: 'GitHub repo', href: 'https://github.com/CSCE-331-Fall-2026-901-912/Project3-Squad-63' },
      { label: 'Live site', href: 'https://project3-squad-63.onrender.com' },
    ],
  },
  {
    title: 'Workspace Filter',
    image: 'images/IMG_8125.png',
    imageAlt: 'Workspace Filter desktop application',
    tags: ['C#', 'WPF', '.NET 8', 'Multithreading'],
    description:
      'An internal desktop application for searching through large numbers of files for testing and identifying user bugs.',
    bullets: [
      'Migrated a legacy C#/WPF engineering tool to .NET 8 and rebuilt it to parse binary project files into searchable attributes.',
      'Used multithreaded background processing to show real-time match counts quickly, eliminating manual file inspection.',
      'Added multi-criteria filters on top of the existing ones based on company needs.',
    ],
  },
  {
    title: 'Telemetry Dashboard',
    image: 'images/IMG_3044.png',
    imageAlt: 'Telemetry dashboard with charts',
    tags: ['ASP.NET Core 8', 'Azure App Insights', 'KQL', 'Docker'],
    description:
      'An internal telemetry dashboard that lets a company see and evaluate its product based on customer usage.',
    bullets: [
      'Built the full-stack dashboard from the ground up as an ASP.NET Core 8 web app that turns Azure Application Insights telemetry (via KQL queries) into charts and metrics.',
      'Added 10+ telemetry event types to the production code to supply new metrics for the dashboard.',
      'Deployed the web app through a Docker / Azure DevOps CI/CD pipeline.',
    ],
  },
  {
    title: 'Swift Connect',
    image: 'images/SC.png',
    imageAlt: 'Swift Connect login screen',
    tags: ['Hackathon', 'Authentication UI'],
    description:
      'A high-performance optimization engine designed to streamline flight operations and tactical decision-making by translating complex operational scenarios into actionable, real-time recommendations.',
    bullets: [
      'Developed a multi-state login interface, handling authentication success and showing error feedback for invalid credentials.',
    ],
    links: [
      { label: 'GitHub repo', href: 'https://github.com/joshuawlee/TAMU_HACK_26.git' },
      { label: 'Devpost', href: 'https://devpost.com/software/swift-connect' },
    ],
  },
  {
    title: 'Football Scoreboard',
    image: 'images/FS.png',
    imageAlt: 'Football scoreboard desktop app',
    tags: ['JavaFX', 'MVC', 'Unit testing'],
    description:
      'A real-time American football scoreboard desktop app built on a Model–View–Controller architecture, turning live scoring actions into an instantly updating game display with full undo and reset support.',
    bullets: [
      'Isolated all game logic into a UI-independent model, wired to a SceneBuilder/FXML view with custom CSS.',
      'Added input validation and alert dialogs, and verified the model with unit tests covering error paths.',
    ],
  },
];

function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="project-media">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <ul className="tags">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <p>{project.description}</p>
        <ul>
          {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        {project.links && (
          <div className="btn-row">
            {project.links.map((link) => (
              <a key={link.href} className="btn btn-sm" href={link.href}>{link.label}</a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="eyebrow">Portfolio</p>
        <h1>Projects</h1>
        <p className="lead">
          A selection of things I've built — from hackathon prototypes to internal tools used in production.
        </p>
      </section>

      <section className="section project-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Up next</p>
          <h2>Current project</h2>
        </div>
        <article className="card future-card">
          <h3>Chinese Drama Website</h3>
          <p>
            A website that compiles Chinese drama information in one place, showing both international and
            Chinese audience ratings and comments side by side so people don't have to search twice.
          </p>
          <p>
            I want to add a mind-map graph that shows the connections between actor and actress pairings
            across productions. It's a passion project, but one I'd use myself — especially the mind map, since
            that's information I'm really interested in visualizing.
          </p>
          <div className="btn-row">
            <a className="btn btn-sm" href="https://github.com/SnailyIvana/cdrama-website">GitHub repo</a>
          </div>
        </article>
      </section>
    </main>
  );
}
