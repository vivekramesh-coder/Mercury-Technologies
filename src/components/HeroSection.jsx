export default function HeroSection({ onNavigate }) {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content-wrap">
          <h1 className="hero-title">
            Transforming <span className="text-accent">Ideas Into Reality</span>
          </h1>
          <p className="hero-description">
            We build modern AI-driven applications and premium digital solutions
            for startups and businesses with powerful user experiences and
            innovative technologies.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary-terracotta"
              onClick={() => onNavigate('services')}
            >
              Explore Our Work →
            </button>
            <button
              type="button"
              className="btn-outline-slate"
              onClick={() => onNavigate('contact')}
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
