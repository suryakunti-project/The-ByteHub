import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Twitter,
} from 'lucide-react';

function ByteHubQR() {
  // Clean stylized vector QR pattern for contact card
  const modules = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,0,1],
    [0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,1,1,0],
    [1,1,0,1,1,1,1,0,1,1,0,1,1,1,0,1,0,0,1],
    [0,0,0,0,0,0,0,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,1,1,1,1,1,1,0,0,1,1,1,0,1,0,0,1,1,0],
    [1,0,0,0,0,0,1,0,1,0,0,1,1,1,1,0,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,0],
    [1,0,1,1,1,0,1,0,0,1,1,1,0,1,0,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,1,1,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,0,1],
  ];

  return (
    <svg
      viewBox="0 0 21 21"
      className="qr-svg"
      role="img"
      aria-label="QR code to connect with The ByteHub"
    >
      <rect width="21" height="21" rx="2" fill="#050D1A" />
      {modules.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={x + 1}
              y={y + 1}
              width="0.92"
              height="0.92"
              rx="0.2"
              fill={
                (x < 7 && y < 7) || (x > 11 && y < 7) || (x < 7 && y > 11)
                  ? '#00A6FF'
                  : '#E8F4FF'
              }
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Web Development',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="section-container contact-grid">
        <div className="contact-info reveal">
          <div className="section-kicker">
            <span className="kicker-line" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="section-title section-title--left">
            Let’s Turn Your Idea Into <span className="text-electric">Innovation.</span>
          </h2>
          <p className="body-muted">
            Ready to launch a flagship website, brand identity, or AI-powered product?
            Send us a message and our team will respond within 24 hours.
          </p>

          <div className="contact-channels">
            <a href="mailto:hello@thebytehub.com" className="contact-channel-card">
              <span className="contact-channel-icon">
                <Mail size={18} />
              </span>
              <div>
                <small>Email Us</small>
                <strong>hello@thebytehub.com</strong>
              </div>
              <ArrowUpRight size={16} className="contact-channel-arrow" />
            </a>

            <div className="contact-channel-card">
              <span className="contact-channel-icon">
                <MapPin size={18} />
              </span>
              <div>
                <small>Studio</small>
                <strong>Global Remote · Digital First</strong>
              </div>
            </div>
          </div>

          <div className="contact-bottom-row">
            <div className="contact-qr-box">
              <ByteHubQR />
              <div className="contact-qr-copy">
                <strong>Scan to Connect</strong>
                <span>Quick access to The ByteHub portfolio &amp; inquiries.</span>
              </div>
            </div>

            <div className="contact-socials">
              <span>Follow Us</span>
              <div className="social-icon-row">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={16} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={16} />
                </a>
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                  <Twitter size={16} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form reveal" style={{ '--delay': '120ms' }} onSubmit={handleSubmit}>
          <div className="form-header">
            <span>START A PROJECT</span>
            <span className="status-indicator">
              <i aria-hidden="true" />
              Available
            </span>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Your Name</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Alex Morgan"
                value={formData.name}
                onChange={handleChange}
              />
            </label>
            <label className="form-field">
              <span>Email Address</span>
              <input
                type="email"
                name="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Service Interested In</span>
            <select name="service" value={formData.service} onChange={handleChange}>
              <option value="Web Development">Web Development</option>
              <option value="Graphic & UI/UX Design">Graphic &amp; UI/UX Design</option>
              <option value="Digital Solutions">Digital Solutions</option>
              <option value="AI & Technology">AI &amp; Technology</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </label>

          <label className="form-field">
            <span>Project Brief</span>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell us about your goals, timeline, and vision..."
              value={formData.message}
              onChange={handleChange}
            />
          </label>

          <button type="submit" className="btn btn--primary form-submit">
            {submitted ? (
              <>
                <span>Inquiry Received</span>
                <CheckCircle2 size={17} />
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send size={15} />
              </>
            )}
          </button>

          {submitted && (
            <p className="form-feedback">
              Thank you, {formData.name || 'friend'}! Your message has been recorded. We’ll get back to you shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
