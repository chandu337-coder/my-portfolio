import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { navLinks, siteProfile } from '../../data/portfolioData';
import { MobileMenu } from './MobileMenu';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container navbar__inner">
          <div className="navbar__brand-group">
            <a href="#top" className="navbar__monogram" aria-label={`${siteProfile.fullName} home`}>
              <span className="navbar__monogram-mark">{siteProfile.monogram}</span>
              <span>{siteProfile.fullName}</span>
            </a>

            {siteProfile.status.active && (
              <div className="navbar__status-pill" aria-label="Current status">
                <span className="navbar__status-dot" aria-hidden="true" />
                <span>{siteProfile.status.label}</span>
              </div>
            )}
          </div>

          <div className="navbar__right">
            <nav aria-label="Primary navigation">
              <ul className="navbar__links">
                {navLinks.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="navbar__link">
                      <span className="navbar__link-index" aria-hidden="true">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="navbar__toggle-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
