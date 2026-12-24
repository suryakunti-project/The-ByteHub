import { ArrowUp, Github, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';
import ByteHubLogo from './ByteHubLogo.jsx';
import { navLinks } from '../data/siteData.js';

export default function Footer({ currentRoute = '/', onNavigate }) {
  const linkHref = (hash) => (currentRoute === '/work' ? `/${hash}` : hash);
  const handleNav = (e, hash) => {
    if (currentRoute === '/work' && onNavigate) {
      e.preventDefault();
      onNavigate(`/${hash}`);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-glow" aria-hidden="true" />
      <div className="section-container footer-grid">
        <div className="footer-brand">
          <ByteHubLogo
            size="md"
            href={linkHref('#home')}
            onClick={(e) => {
              if (currentRoute === '/work' && onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
          />
          <p className="footer-tagline">
            Ideas Into <span className="text-electric">Innovation.</span>
          </p>
          <p className="footer-desc">
            A Group of Creative Minds building next-generation web experiences,
            futuristic interfaces, and intelligent digital products.
          </p>
          <div className="social-icon-row">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <Twitter size={15} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={15} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={linkHref(link.href)} onClick={(e) => handleNav(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href={linkHref('#services')} onClick={(e) => handleNav(e, '#services')}>Web Development</a></li>
            <li><a href={linkHref('#services')} onClick={(e) => handleNav(e, '#services')}>Graphic &amp; UI/UX Design</a></li>
            <li><a href={linkHref('#services')} onClick={(e) => handleNav(e, '#services')}>Digital Solutions</a></li>
            <li><a href={linkHref('#services')} onClick={(e) => handleNav(e, '#services')}>AI &amp; Technology</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <a href="mailto:hello@thebytehub.com" className="footer-email">
            <Mail size={15} />
            <span>hello@thebytehub.com</span>
          </a>
          <p className="footer-note">
            Let’s build something extraordinary for a smarter, digital tomorrow.
          </p>
        </div>
      </div>

      <div className="section-container footer-bottom">
        <span>© {new Date().getFullYear()} The ByteHub. All rights reserved.</span>
        <a
          href={currentRoute === '/work' ? '/work' : '#home'}
          className="back-to-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span>Back to Top</span>
          <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
