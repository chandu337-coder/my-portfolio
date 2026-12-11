import { useEffect, useState } from 'react';
import { getTopicById } from '../data/theoryTopics';

const TOPIC_PREFIX = '#/theory/';

/**
 * Hash routing for theory topic pages.
 *   #/theory/<topicId>  → topic page
 *   anything else        → home view (existing anchor sections)
 *
 * Returns { topic, topicId } where topic is null on the home view.
 */
export function useTheoryRoute() {
  const parse = () => {
    const hash = window.location.hash;
    if (hash.startsWith(TOPIC_PREFIX)) {
      const id = decodeURIComponent(hash.slice(TOPIC_PREFIX.length)).split(/[/?#]/)[0];
      return id || null;
    }
    return null;
  };

  const [topicId, setTopicId] = useState(parse);

  useEffect(() => {
    const onHashChange = () => setTopicId(parse());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const topic = topicId ? getTopicById(topicId) : null;

  useEffect(() => {
    if (topic) {
      document.title = `${topic.title} · DAA Theory`;
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.title = 'Design & Analysis of Algorithms · Self-Learning Portfolio';
    }
  }, [topic]);

  return { topic, topicId };
}

export function topicHref(id) {
  return `#/theory/${id}`;
}
