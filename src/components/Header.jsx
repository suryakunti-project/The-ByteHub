import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ByteHubLogo from './ByteHubLogo.jsx';
import { navLinks } from '../data/siteData.js';

export default function Header({ currentRoute = '/', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleLinkClick = (e, href, id) => {
    setMenuOpen(false);
    if (currentRoute === '/work' && onNavigate) {
      e.preventDefault();
      onNavigate(`/${href}`);
      return;
    }
    if (id) setActiveSection(id);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentRoute === '/work') {
      setActiveSection('projects');
      return undefined;
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [currentRoute]);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="nav-container">
        <ByteHubLogo
          size="md"
          href={currentRoute === '/work' ? '/' : '#home'}
          onClick={(e) => {
            if (currentRoute === '/work' && onNavigate) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
        />

        <nav
          className={`nav-menu ${menuOpen ? 'nav-menu--open' : ''}`}
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={currentRoute === '/work' ? `/${link.href}` : link.href}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, link.href, link.id)}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={currentRoute === '/work' ? '/#contact' : '#contact'}
            className="nav-cta nav-cta--mobile"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Get Started
            <ArrowUpRight size={15} strokeWidth={2} />
          </a>
        </nav>

        <div className="nav-right">
          <a
            href={currentRoute === '/work' ? '/#contact' : '#contact'}
            className="nav-cta"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Get Started
            <ArrowUpRight size={15} strokeWidth={2} />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
