import { marqueeItems } from '../../data/portfolioData';
import './MarqueeStrip.css';

export function MarqueeStrip() {
  return (
    <div className="marquee" aria-label="Disciplines and focus areas">
      <div className="marquee__track">
        <div className="marquee__group">
          {marqueeItems.map((item) => (
            <span key={`a-${item}`} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__dot" aria-hidden="true" />
            </span>
          ))}
        </div>

        <div className="marquee__group" aria-hidden="true">
          {marqueeItems.map((item) => (
            <span key={`b-${item}`} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
