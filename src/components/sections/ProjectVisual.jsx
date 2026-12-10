import './ProjectVisual.css';

/**
 * Custom dark-room technical representations for each project.
 */
export function ProjectVisual({ type, title }) {
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="project-visual__inner">
        {type === 'library' && (
          <div className="project-visual__stage">
            <span className="mono-label">OOP ARCHITECTURE // MYLIBRARY[]</span>
            <div className="project-visual__code">
              <div>
                <span className="project-visual__code-accent">class</span>{' '}
                <span className="project-visual__code-bright">Book</span> {'{'}
              </div>
              <div>
                &nbsp;&nbsp;<span className="project-visual__code-accent">#id</span> =
                crypto.randomUUID();
              </div>
              <div>{'}'}</div>
            </div>
            <div className="project-visual__rows">
              <div className="project-visual__row">
                <span>myLibrary.push(new Book(...))</span>
                <span className="project-visual__row-tag">PRIVATE #ID</span>
              </div>
              <div className="project-visual__row">
                <span>Factory &amp; Constructor Pattern</span>
                <span className="project-visual__row-tag">ES6+</span>
              </div>
            </div>
          </div>
        )}

        {type === 'timeline' && (
          <svg className="project-visual__svg" viewBox="0 0 400 240" fill="none">
            <title>{title}</title>
            <rect
              x="24"
              y="28"
              width="352"
              height="92"
              rx="8"
              fill="#0E1012"
              stroke="rgba(244,244,240,0.14)"
            />
            <polygon points="188,62 188,88 212,75" fill="#C8FF2E" />
            <rect
              x="24"
              y="134"
              width="352"
              height="26"
              rx="5"
              fill="rgba(200,255,46,0.08)"
              stroke="rgba(200,255,46,0.35)"
            />
            <rect x="44" y="141" width="96" height="12" rx="3" fill="#C8FF2E" opacity="0.85" />
            <rect
              x="154"
              y="141"
              width="124"
              height="12"
              rx="3"
              fill="rgba(244,244,240,0.28)"
            />
            <rect
              x="24"
              y="170"
              width="352"
              height="26"
              rx="5"
              fill="#121417"
              stroke="rgba(244,244,240,0.12)"
            />
            <rect x="64" y="177" width="144" height="12" rx="3" fill="rgba(244,244,240,0.18)" />
            <line x1="200" y1="126" x2="200" y2="206" stroke="#C8FF2E" strokeWidth="1.8" />
            <circle cx="200" cy="126" r="4" fill="#C8FF2E" />
          </svg>
        )}

        {type === 'ai' && (
          <div className="project-visual__stage">
            <span className="mono-label">LOCAL INFERENCE // CPU</span>
            <div className="project-visual__rows">
              <div className="project-visual__row">
                <span>Runtime</span>
                <span className="project-visual__row-tag">Ollama 0.40.18</span>
              </div>
              <div className="project-visual__row">
                <span>Model</span>
                <span className="project-visual__row-tag">Qwen 3.5 4B Q4_K_M</span>
              </div>
              <div className="project-visual__row">
                <span>CLI Client</span>
                <span className="project-visual__row-tag">OpenCode 1.19.6</span>
              </div>
            </div>
          </div>
        )}

        {type === 'terminal' && (
          <div className="project-visual__stage">
            <span className="mono-label">KALI LINUX // HYPRLAND</span>
            <div className="project-visual__code">
              <div>
                <span className="project-visual__code-accent">~$</span> uname -s && echo $XDG_CURRENT_DESKTOP
              </div>
              <div className="project-visual__code-bright">Linux · Hyprland (JaKooLit)</div>
              <div>
                <span className="project-visual__code-accent">~$</span> waypaper --backend swww
              </div>
            </div>
            <div className="project-visual__rows">
              <div className="project-visual__row">
                <span>WSL · Bash · GCC</span>
                <span className="project-visual__row-tag">CONFIGURED</span>
              </div>
            </div>
          </div>
        )}

        {type === 'portfolio' && (
          <svg className="project-visual__svg" viewBox="0 0 400 240" fill="none">
            <title>{title}</title>
            <g stroke="rgba(244,244,240,0.09)">
              <line x1="80" y1="0" x2="80" y2="240" />
              <line x1="200" y1="0" x2="200" y2="240" />
              <line x1="320" y1="0" x2="320" y2="240" />
              <line x1="0" y1="60" x2="400" y2="60" />
              <line x1="0" y1="120" x2="400" y2="120" />
              <line x1="0" y1="180" x2="400" y2="180" />
            </g>
            <rect
              x="40"
              y="36"
              width="320"
              height="64"
              rx="6"
              fill="#121417"
              stroke="rgba(244,244,240,0.18)"
            />
            <rect x="58" y="54" width="128" height="10" rx="4" fill="#F4F4F0" opacity="0.85" />
            <rect x="58" y="72" width="76" height="6" rx="3" fill="#C8FF2E" />
            <rect
              x="40"
              y="116"
              width="180"
              height="86"
              rx="6"
              fill="#121417"
              stroke="rgba(200,255,46,0.45)"
            />
            <rect
              x="234"
              y="116"
              width="126"
              height="86"
              rx="6"
              fill="#121417"
              stroke="rgba(244,244,240,0.15)"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
