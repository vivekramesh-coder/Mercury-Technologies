import { SOLUTIONS } from '../data/siteContent';

export default function SolutionsSection({ onNavigate }) {
  return (
    <section id="solutions" className="solutions-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">
            Smart <span className="text-accent">Solutions</span>
          </h2>
          <p className="section-subtitle">
            Reshaping industries with automation, AI, and cutting-edge
            innovation.
          </p>
        </div>

        {SOLUTIONS.map((solution) => (
          <div
            key={solution.title}
            className={`solution-row${solution.reverse ? ' is-reversed' : ''}`}
          >
            <div className="solution-media-col">
              <img
                src={solution.image}
                alt={solution.title}
                className="image-placeholder solution-image-placeholder"
              />
            </div>

            <div className="solution-text-col">
              <h6 className="solution-category">{solution.category}</h6>
              <h3 className="solution-title">{solution.title}</h3>
              <p className="solution-description">{solution.description}</p>
              <ul className="solution-list">
                {solution.bullets.map((bullet) => (
                  <li key={bullet}>✓ {bullet}</li>
                ))}
              </ul>
              <button
                type="button"
                className="solution-cta"
                onClick={() => onNavigate('contact')}
              >
                Learn More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
