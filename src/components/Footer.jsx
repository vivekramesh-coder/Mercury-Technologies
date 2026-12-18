import { FOOTER_NAV_LINKS } from '../data/siteContent';

function LinkedInIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  );
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-blur-orb" aria-hidden="true" />
      <div className="container footer-container">
        <div className="footer-columns">
          <div className="footer-col-brand">
            <h1 className="footer-brand-title">
              MERCURY <span className="text-accent">TECHNOLOGY</span>
            </h1>
            <p className="footer-brand-desc">
              Building innovative digital experiences with modern technology
              solutions for businesses worldwide.
            </p>
          </div>

          <div className="footer-col-partnership">
            <h5 className="footer-heading">Partnership</h5>
            <div className="footer-partnership-links">
              <a
                href="https://thiran360ai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link footer-link-offset"
              >
                Thiran360 AI
              </a>
              <a
                href="https://www.linkedin.com/in/manickavasagarg/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-linkedin-person"
              >
                <span className="footer-icon-badge-sm">
                  <LinkedInIcon size={14} />
                </span>
                <span>ManickaVasagar</span>
              </a>
            </div>
          </div>

          <div className="footer-col-nav">
            <h5 className="footer-heading">Navigation</h5>
            <div className="footer-nav-links">
              {FOOTER_NAV_LINKS.map((item) => (
                <a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  className="footer-link"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.targetId);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col-contact">
            <h5 className="footer-heading">Contact</h5>
            <p className="footer-contact-text">Coimbatore, Tamil Nadu</p>
            <p className="footer-contact-email">info@mercurytechnology.in</p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/merc_urytechnology?igsh=NGRxY28wYnBnenJk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mercury Technology Instagram"
                className="footer-social-circle"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mercury-technology-9a2771409/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mercury Technology LinkedIn"
                className="footer-social-circle"
              >
                <LinkedInIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="footer-copyright">
          © 2026 MERCURY TECHNOLOGY. Crafted with innovation.
        </div>
      </div>
    </footer>
  );
}
