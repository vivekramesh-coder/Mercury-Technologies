import { useState } from 'react';
import { NAV_LINKS } from '../data/siteContent';

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (targetId) => {
    setMenuOpen(false);
    onNavigate(targetId);
  };

  return (
    <>
      <nav className="site-navbar">
        <div className="container navbar-inner">
          <button
            type="button"
            className="navbar-brand"
            onClick={() => handleNavClick('home')}
          >
            MERCURY <span className="text-accent">TECHNOLOGY</span>
          </button>

          <button
            type="button"
            className="navbar-toggler"
            aria-controls="navbar"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <div
            id="navbar"
            className={`navbar-collapse${menuOpen ? ' is-open' : ''}`}
          >
            <div className="navbar-nav">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  className="nav-link"
                  onClick={() => handleNavClick(item.targetId)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <div className="navbar-spacer" aria-hidden="true" />
    </>
  );
}
