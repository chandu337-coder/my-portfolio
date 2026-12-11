import { useState, useEffect } from 'react';
import { getExperimentById } from '../data/labExperiments';

const EXPERIMENT_PREFIX = '#/lab/';

export function useLabRoute() {
  const parse = () => {
    const hash = window.location.hash;
    if (hash.startsWith(EXPERIMENT_PREFIX)) {
      const id = decodeURIComponent(hash.slice(EXPERIMENT_PREFIX.length)).split(/[/?#]/)[0];
      return id || null;
    }
    return null;
  };

  const [experimentId, setExperimentId] = useState(parse());

  useEffect(() => {
    const onHashChange = () => setExperimentId(parse());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const experiment = experimentId ? getExperimentById(experimentId) : null;

  useEffect(() => {
    if (experiment) {
      document.title = `${experiment.title} · DAA Lab`;
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.title = 'Design & Analysis of Algorithms · Self-Learning Portfolio';
    }
  }, [experiment]);

  return { experiment, experimentId };
}

export function labHref(id) {
  return `#/lab/${id}`;
}
