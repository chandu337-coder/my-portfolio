import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { navLinks, siteProfile } from '../../data/portfolioData';
import './MobileMenu.css';

export function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-nav-drawer"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <nav aria-label="Mobile links">
            <ul className="mobile-menu__nav">
              {navLinks.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.04 + idx * 0.05,
                    duration: 0.32,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <a href={item.href} className="mobile-menu__link" onClick={onClose}>
                    <span className="mobile-menu__index">{item.index}</span>
                    <span>{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__footer">
            <p className="mobile-menu__email">{siteProfile.fullName}</p>
            <p className="mobile-menu__meta">
              {siteProfile.title} — {siteProfile.subtitle}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
