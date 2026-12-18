import { useEffect, useState } from 'react';
import { CONTACT_SERVICE_OPTIONS } from '../data/siteContent';

const INITIAL_FORM_STATE = {
  firstName: '',
  lastName: '',
  email: '',
  service: 'Service of Interest',
  message: '',
};

export default function ContactSection({ preselectedService }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (field) => (event) => {
    setFeedback('');
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.firstName.trim() || !formData.email.trim()) {
      setFeedback('Please enter your first name and email address.');
      return;
    }
    setFeedback(
      'Thank you for reaching out. Your inquiry has been recorded locally.'
    );
    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">
            Send Us a <span className="text-accent">Message</span>
          </h2>
          <p className="contact-subtitle">
            Let&apos;s build something extraordinary together
          </p>
        </div>

        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit} noValidate>
            <div className="contact-name-row">
              <input
                type="text"
                placeholder="First Name"
                className="contact-input"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                aria-label="First Name"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="contact-input"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                aria-label="Last Name"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="contact-input contact-field-mt"
              value={formData.email}
              onChange={handleChange('email')}
              aria-label="Email Address"
            />

            <div className="contact-select-wrap">
              <select
                className="contact-select"
                value={formData.service}
                onChange={handleChange('service')}
                aria-label="Service of Interest"
              >
                {CONTACT_SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={5}
              placeholder="Tell us about your project..."
              className="contact-textarea contact-field-mt"
              value={formData.message}
              onChange={handleChange('message')}
              aria-label="Tell us about your project"
            />

            <button type="submit" className="contact-submit-btn">
              Send Message
            </button>

            {feedback && (
              <div className="contact-feedback" role="status">
                {feedback}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
