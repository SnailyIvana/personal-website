import { Link, NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/qualifications', label: 'Qualifications' },
  { to: '/activities', label: 'Activities' },
];

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main">
      <div className="navbar-left">
        <Link to="/" className="brand" title="Home">
          <span className="nav-avatar">
            <img src="images/web/avatar.jpg" alt="" />
          </span>
          <span className="brand-name">Ivana Lau</span>
        </Link>
      </div>

      <div className="navbar-right">
        {/* NavLink adds the "active" class automatically on the current page */}
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} className="nav-link">
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/sandbox" className="nav-sandbox" title="Snail Dash (AI page)">
          <span className="nav-avatar">
            <img src="images/web/snail-avatar.jpg" alt="Snail Dash" />
          </span>
        </NavLink>
      </div>
    </nav>
  );
}
