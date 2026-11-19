const SERVICE = [
  {
    name: 'CSCBC',
    nameSuffix: " Children's Sunday School",
    href: 'https://cscbc.org/',
    image: 'images/CSCBC.png',
    imageAlt: 'CSCBC logo',
    contain: true,
    description:
      'I love working with kids, so serving the children of CSCBC feels less like service and more like fun. I mainly assist the teacher with classroom management and help make lessons more interactive and engaging.',
  },
  {
    name: 'Big Event',
    href: 'https://bigevent.tamu.edu/',
    image: 'https://bigevent.tamu.edu/wp-content/uploads/2026/03/Apply-Page-Image-24-e1774026203298-2371x1350.png',
    imageAlt: 'Big Event volunteers at Texas A&M',
    description:
      'My organization and I took part in Big Event, visiting neighborhood homes around College Station and helping with yard work as a way to give back to the community.',
  },
  {
    name: 'East Fort Bend',
    href: 'https://www.fortbendcarecenter.org/',
    image: 'images/web/east-fort-bend.jpg',
    imageAlt: 'Children and volunteers at an East Fort Bend event',
    description:
      "For six years I've volunteered with a program that provides assistance and resources for underprivileged communities, including minorities living on the east side of Fort Bend County.",
    bullets: [
      "Helped with summer camps, food deliveries, and leading worship and discussions during the monthly children's program.",
    ],
  },
];

const HOBBIES = [
  {
    label: 'Reading Chinese novels',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/a2/e0/d0/eslite-travel-books.jpg?w=900&h=500&s=1',
    imageAlt: 'Shelves of books in a bookstore',
  },
  {
    label: 'Music: piano, violin, guitar, arranging & conducting',
    image: 'images/web/music.jpg',
    imageAlt: 'String orchestra performing on stage',
    position: '50% 80%',
  },
  {
    label: 'Folding origami',
    image: 'https://momath.org/wp-content/uploads/2020/06/Folding-Fridays.jpg',
    imageAlt: 'Folded origami pieces',
  },
  {
    label: 'Writing poems',
    image: 'https://miro.medium.com/1*T1aGr61aXWcXJFykk26wFw.jpeg',
    imageAlt: 'A notebook with handwritten writing',
  },
];

export default function Activities() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="eyebrow">Activities</p>
        <h1>Beyond the classroom</h1>
        <p className="lead">The communities I serve and the hobbies that keep me creative.</p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Community service</h2>
        </div>
        <div className="stack">
          {SERVICE.map((item) => (
            <article key={item.name} className="card media-card">
              <div>
                <h3>
                  <a href={item.href}>{item.name}</a>
                  {item.nameSuffix}
                </h3>
                <p>{item.description}</p>
                {item.bullets && (
                  <ul>
                    {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </div>
              <img
                className={item.contain ? 'contain' : undefined}
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Hobbies</h2>
        </div>
        <div className="hobby-grid">
          {HOBBIES.map((hobby) => (
            <figure key={hobby.label} className="card hobby">
              <img
                src={hobby.image}
                alt={hobby.imageAlt}
                loading="lazy"
                style={hobby.position ? { objectPosition: hobby.position } : undefined}
              />
              <figcaption>{hobby.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
