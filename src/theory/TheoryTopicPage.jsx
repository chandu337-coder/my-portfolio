import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { theoryTopics } from '../data/theoryTopics';
import { TopicInteractive } from './interactives';
import { topicHref } from './useTheoryRoute';
import './TheoryTopicPage.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

/* --- tiny pseudocode highlighter (keyword / comment / number / string) --- */

const KEYWORDS = new Set([
  'if', 'else', 'for', 'while', 'do', 'return', 'function', 'procedure',
  'let', 'var', 'const', 'then', 'end', 'break', 'continue', 'in', 'of',
  'Print', 'Output', 'Input', 'True', 'False', 'true', 'false',
]);

function highlightLine(line, lineKey) {
  if (line.trim().startsWith('//') || line.trim().startsWith('#')) {
    return (
      <span key={lineKey} className="tp-tok-comment">
        {line}
      </span>
    );
  }
  const parts = line.split(/(\s+|[\[\](),:;+*/=<>≤≥←→θΘ∞·×÷−-])/g).filter(Boolean);
  return parts.map((part, i) => {
    if (KEYWORDS.has(part)) {
      return (
        <span key={i} className="tp-tok-kw">
          {part}
        </span>
      );
    }
    if (/^[A-Z][A-Z0-9_]*$/.test(part) && part.length > 1) {
      return (
        <span key={i} className="tp-tok-fn">
          {part}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(part)) {
      return (
        <span key={i} className="tp-tok-num">
          {part}
        </span>
      );
    }
    if (/^[a-zA-Z][a-zA-Z0-9_]*$/.test(part) && i > 0 && parts[i - 1]?.trim().endsWith('(')) {
      return (
        <span key={i} className="tp-tok-fn">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function Pseudocode({ lines }) {
  return (
    <div className="tp-code-wrap">
      <div className="tp-code-head">
        <span className="mono-label tp-code-title">Pseudocode</span>
        <span className="tp-code-dots" aria-hidden="true">
          <i /><i /><i />
        </span>
      </div>
      <pre className="tp-pre" aria-label="Pseudocode">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="tp-code-line">
              <span className="tp-code-no" aria-hidden="true">{i + 1}</span>
              <span className="tp-code-text">{highlightLine(line, i)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* --- section blocks --- */

function Section({ index, id, title, children }) {
  if (!children) return null;
  return (
    <motion.section
      id={id}
      className="tp-section"
      aria-labelledby={`${id}-heading`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EXPO_EASE }}
    >
      <div className="tp-section-head">
        <span className="tp-section-index">{index}</span>
        <span className="tp-section-rule" aria-hidden="true" />
        <h2 id={`${id}-heading`} className="tp-section-title">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

function Paragraphs({ items }) {
  if (!items?.length) return null;
  if (items.length === 1) {
    return (
      <p className="tp-para">
        <RichText text={items[0]} />
      </p>
    );
  }
  return (
    <div className="tp-paras">
      {items.map((text, i) => (
        <p key={i} className="tp-para">
          <RichText text={text} />
        </p>
      ))}
    </div>
  );
}

function Placeholder({ label }) {
  return (
    <div className="tp-placeholder" role="note">
      <span className="tp-placeholder-badge">Not yet prepared</span>
      <p>
        <strong>{label}</strong> for this topic has not been written yet. This slot is reserved in the
        page structure and will be filled with prepared content — no placeholder filler is presented as
        finished material.
      </p>
    </div>
  );
}

function RichText({ text }) {
  if (!text) return null;
  const nodes = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      nodes.push(
        <strong key={key++} className="tp-strong">
          {m[1]}
        </strong>,
      );
    } else {
      nodes.push(
        <em key={key++} className="tp-em">
          {m[2]}
        </em>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function ExampleCards({ examples }) {
  if (!examples?.length) return <Placeholder label="Worked examples" />;
  return (
    <div className="tp-examples">
      {examples.map((ex, i) => (
        <article key={ex.title} className="tp-example-card">
          <div className="tp-example-head">
            <span className="tp-example-no">Ex {i + 1}</span>
            <h4 className="tp-example-title">{ex.title}</h4>
          </div>
          <p className="tp-example-body">
            <RichText text={ex.body} />
          </p>
          {ex.result && (
            <div className="tp-example-result">
              <span className="tp-example-result-label">Result</span>
              <span className="tp-example-result-value">
                <RichText text={ex.result} />
              </span>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

/* --- page --- */

const SECTION_DEFS = [
  { num: '01', id: 'introduction', title: 'Introduction' },
  { num: '02', id: 'description', title: 'Description' },
  { num: '03', id: 'examples', title: 'Examples' },
  { num: '04', id: 'algorithm', title: 'Algorithm' },
  { num: '05', id: 'complexity', title: 'Time Complexity' },
  { num: '06', id: 'applications', title: 'Applications' },
];

export function TheoryTopicPage({ topic }) {
  const idx = theoryTopics.findIndex((t) => t.id === topic.id);
  const prev = idx > 0 ? theoryTopics[idx - 1] : null;
  const next = idx < theoryTopics.length - 1 ? theoryTopics[idx + 1] : null;
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id.replace('tp-', ''));
        });
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );
    SECTION_DEFS.forEach((def) => {
      const el = document.getElementById(`tp-${def.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [topic.id]);

  return (
    <div className="tp-page">
      <div className="container tp-container">
        {/* Breadcrumb */}
        <nav className="tp-breadcrumb" aria-label="Breadcrumb">
          <a href="#theory">Theory</a>
          <span aria-hidden="true">/</span>
          <span className="tp-breadcrumb-current" aria-current="page">
            {topic.title}
          </span>
        </nav>

        {/* Hero */}
        <motion.header
          className="tp-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EXPO_EASE }}
        >
          <div className="tp-hero-meta">
            <span className="tp-code">{topic.code}</span>
            <span className="tp-category">{topic.category}</span>
            {topic.status !== 'complete' && <span className="tp-status">In preparation</span>}
          </div>
          <h1 className="tp-hero-title">{topic.title}</h1>
          <p className="tp-hero-subtitle">{topic.subtitle}</p>
          <p className="tp-hero-summary">{topic.summary}</p>
          <div className="tp-hero-chips">
            <span className="tp-chip tp-chip-gold">{topic.complexityBadge}</span>
            <span className="tp-chip">{topic.code} · Theory</span>
          </div>
        </motion.header>

        <div className="tp-layout">
          {/* Sticky section nav */}
          <aside className="tp-rail" aria-label="On this page">
            <div className="tp-rail-inner">
              <span className="mono-label tp-rail-label">On this page</span>
              <ul className="tp-rail-list">
                {SECTION_DEFS.map((def) => (
                  <li key={def.id}>
                    <a
                      href={`#tp-${def.id}`}
                      className={`tp-rail-link ${activeSection === def.id ? 'tp-rail-link-active' : ''}`}
                    >
                      <span className="tp-rail-num">{def.num}</span>
                      {def.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="tp-rail-back">
                <a href="#theory" className="tp-back-link">
                  ← All theory topics
                </a>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="tp-main">
            <Section index="01" id="tp-introduction" title="Introduction">
              <TopicBodySlice topic={topic} slice="introduction" />
            </Section>

            <Section index="02" id="tp-description" title="Description">
              <TopicBodySlice topic={topic} slice="description" />
            </Section>

            <Section index="03" id="tp-examples" title="Examples">
              <TopicBodySlice topic={topic} slice="examples" />
            </Section>

            <Section index="04" id="tp-algorithm" title="Algorithm">
              <TopicBodySlice topic={topic} slice="algorithm" />
              {topic.interactive && <TopicInteractive kind={topic.interactive} />}
            </Section>

            <Section index="05" id="tp-complexity" title="Time Complexity">
              <TopicBodySlice topic={topic} slice="complexity" />
            </Section>

            <Section index="06" id="tp-applications" title="Applications">
              <TopicBodySlice topic={topic} slice="applications" />
            </Section>

            {/* Prev / Next */}
            <nav className="tp-pager" aria-label="Topic navigation">
              {prev ? (
                <a href={topicHref(prev.id)} className="tp-pager-card">
                  <span className="tp-pager-label">← Previous · {prev.code}</span>
                  <span className="tp-pager-title">{prev.title}</span>
                </a>
              ) : (
                <a href="#theory" className="tp-pager-card">
                  <span className="tp-pager-label">← Back</span>
                  <span className="tp-pager-title">Theory dashboard</span>
                </a>
              )}
              {next && (
                <a href={topicHref(next.id)} className="tp-pager-card tp-pager-card-next">
                  <span className="tp-pager-label">Next · {next.code} →</span>
                  <span className="tp-pager-title">{next.title}</span>
                </a>
              )}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders one slice (introduction|description|examples|algorithm|complexity|applications)
 * of a topic's content. For composite topics (combinatorial objects) each
 * sub-topic renders its own full structure under its lettered heading; the
 * 6-part section chrome on the page is shared.
 */
function TopicBodySlice({ topic, slice }) {
  const s = topic.sections;
  if (Array.isArray(s)) {
    return (
      <div className="tp-composite">
        {s.map((sub, si) => (
          <div key={sub.heading} className="tp-sub-block">
            <div className="tp-sub-head">
              <span className="tp-sub-letter">{String.fromCharCode(65 + si)}</span>
              <h3 className="tp-sub-title">{sub.heading}</h3>
            </div>
            <SliceContent sub={sub} slice={slice} />
          </div>
        ))}
      </div>
    );
  }
  return <SliceContent sub={s} slice={slice} flat />;
}

function SliceContent({ sub, slice, flat }) {
  switch (slice) {
    case 'introduction':
      return <Paragraphs items={sub.introduction} />;
    case 'description':
      return <Paragraphs items={sub.description} />;
    case 'examples':
      return <ExampleCards examples={sub.examples} />;
    case 'algorithm':
      return sub.algorithm ? (
        <>
          <Pseudocode lines={sub.algorithm} />
          {sub.algorithmNote && (
            <p className="tp-note">
              <RichText text={sub.algorithmNote} />
            </p>
          )}
        </>
      ) : sub.algorithmNote ? (
        <p className="tp-note">
          <RichText text={sub.algorithmNote} />
        </p>
      ) : (
        <Placeholder label="Algorithm / pseudocode" />
      );
    case 'complexity':
      return sub.complexity ? (
        <ul className="tp-complexity-list">
          {sub.complexity.map((line, i) => (
            <li key={i}>
              <RichText text={line} />
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder label="Time complexity analysis" />
      );
    case 'applications':
      return sub.applications ? (
        <ul className="tp-app-list">
          {sub.applications.map((app) => (
            <li key={app}>{app}</li>
          ))}
        </ul>
      ) : (
        <Placeholder label="Applications" />
      );
    default:
      return null;
  }
}
