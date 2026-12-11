import { siteProfile } from '../../data/portfolioData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__brand">{siteProfile.monogram}</span>
          <span className="footer__meta">
            © {siteProfile.year} {siteProfile.fullName} · DAA Self-Learning Portfolio · KLE Technological University
          </span>
        </div>

        <a href="#top" className="footer__top-btn" aria-label="Back to top">
          <span>Back to Top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
