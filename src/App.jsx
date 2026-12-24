import { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import WhatWeDo from './components/WhatWeDo.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Team from './components/Team.jsx';
import Vision from './components/Vision.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ExploreOurWork from './pages/ExploreOurWork.jsx';

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/work' ? '/work' : '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  const navigate = useCallback((to) => {
    const hashIndex = to.indexOf('#');
    const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) || '/' : to;
    const hash = hashIndex >= 0 ? to.slice(hashIndex + 1) : '';
    const nextPath = normalizePath(rawPath);
    const nextUrl = hash ? `${nextPath}#${hash}` : nextPath;

    if (window.location.pathname !== nextPath || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute(nextPath);

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = normalizePath(window.location.pathname);
      setRoute(nextRoute);
      const hash = window.location.hash.replace(/^#/, '');
      if (nextRoute === '/' && hash) {
        window.setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route === '/work') {
      document.title = 'Explore Our Work — The ByteHub';
      return undefined;
    }

    document.title = 'The ByteHub — Ideas Into Innovation';
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [route]);

  return (
    <div className="app-shell">
      <Preloader />
      <Header currentRoute={route} onNavigate={navigate} />
      <main>
        {route === '/work' ? (
          <ExploreOurWork onNavigate={navigate} />
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <WhatWeDo />
            <About />
            <Services />
            <Projects onNavigate={navigate} />
            <Team />
            <Vision />
            <Contact />
          </>
        )}
      </main>
      <Footer currentRoute={route} onNavigate={navigate} />
    </div>
  );
}
