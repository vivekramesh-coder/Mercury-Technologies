import { ABOUT_CARDS, ABOUT_STATS } from '../data/siteContent';

const IMAGE_PLACEHOLDER_SLOTS = [

  { id: 'about-slot-1', staggered: false, image: '/public/images/image 1.jpeg', alt: 'About 1' },
  { id: 'about-slot-2', staggered: true,  image: '/public/images/image 2.jpeg', alt: 'About 2' },
  { id: 'about-slot-3', staggered: false, image: '/public/images/image 3.jpeg', alt: 'About 3' },
  { id: 'about-slot-4', staggered: true,  image: '/public/images/image 4.jpeg', alt: 'About 4' },
];


export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">About</h2>
        </div>

        <div className="about-top-grid">
          <div>
            <h2 className="about-subheading">Who We Are</h2>
            <p className="about-paragraph">
              Mercury Technology is a modern software company focused on building
              innovative AI-powered digital solutions for businesses around the
              world.
            </p>
            <p className="about-paragraph">
              We combine creativity, technology, and strategy to create scalable
              applications with premium user experiences and future-ready
              solutions.
            </p>

            <div className="about-stats">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <h1 className="stat-value">{stat.value}</h1>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image-grid">
            {IMAGE_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className={slot.staggered ? 'about-image-slot-staggered' : ''}
              >
              <img
                src={slot.image}
                alt={slot.alt}
                className="image-placeholder about-image-placeholder"
              />
              </div>
            ))}
          </div>
        </div>

        <div className="about-cards-grid">
          {ABOUT_CARDS.map((card) => (
            <div key={card.title} className="about-card">
              {card.hasGlow && (
                <div
                  className={
                    card.glowVariant === 'vision'
                      ? 'about-card-glow-vision'
                      : 'about-card-glow-innovation'
                  }
                  aria-hidden="true"
                />
              )}
              <h2 className="about-card-title">{card.title}</h2>
              <p className="about-card-text">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
