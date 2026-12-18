import { SERVICES } from '../data/siteContent';

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="section-subtitle">
            We offer comprehensive technology solutions tailored to your
            business needs, driven by innovation.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="service-card"
              onClick={() => onSelectService(service.contactOption)}
            >
              <div
                className="service-card-placeholder"
                aria-label={`${service.title} image placeholder`}
              />
              <div className="service-card-overlay" aria-hidden="true" />
              <div className="service-card-body">
                <h4 className="service-card-title">{service.title}</h4>
                <p className="service-card-description">{service.description}</p>
                <button
                  type="button"
                  className="service-card-cta"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectService(service.contactOption);
                  }}
                >
                  Learn More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
