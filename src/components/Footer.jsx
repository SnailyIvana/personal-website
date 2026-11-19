export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h2>Connect with me</h2>
          <p className="footer-blurb">I'm always happy to chat about software, security, or teaching.</p>
        </div>
        <ul className="contact-links">
          <li><a className="btn btn-sm btn-primary" href="mailto:ivanalau@tamu.edu">ivanalau@tamu.edu</a></li>
          <li><a className="btn btn-sm" href="https://www.linkedin.com/in/ivanalau/">LinkedIn</a></li>
          <li><a className="btn btn-sm" href="https://github.com/SnailyIvana">GitHub</a></li>
        </ul>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Ivana Lau</p>
    </footer>
  );
}
