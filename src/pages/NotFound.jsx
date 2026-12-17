import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="page not-found">
      <img className="not-found-snail" src="images/web/snail-avatar.jpg" alt="" width="240" height="240" />
      <p className="eyebrow">Error 404</p>
      <h1>This snail took a wrong turn.</h1>
      <p className="lead">
        There's no page at <code>{pathname}</code>. It may have moved, or the link might have a typo.
      </p>
      <div className="btn-row">
        <Link className="btn btn-primary" to="/">Back to home</Link>
        <Link className="btn" to="/portfolio">View my projects</Link>
        <Link className="btn" to="/sandbox">Play Snail Dash</Link>
      </div>
    </main>
  );
}
