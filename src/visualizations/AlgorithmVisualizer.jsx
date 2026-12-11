import { StrassenVisualizer } from './visualizers/StrassenVisualizer';
import { CombinatorialVisualizer } from './visualizers/CombinatorialVisualizer';
import { TopoVisualizer } from './visualizers/TopoVisualizer';
import { SkipListVisualizer } from './visualizers/SkipListVisualizer';
import { BoyerMooreVisualizer } from './visualizers/BoyerMooreVisualizer';
import { TspVisualizer } from './visualizers/TspVisualizer';

export function AlgorithmVisualizer({ kind }) {
  switch (kind) {
    case 'strassen':
      return <StrassenVisualizer />;
    case 'combinatorial':
    case 'combinatorial-objects':
      return <CombinatorialVisualizer />;
    case 'topological-sort':
    case 'topo':
      return <TopoVisualizer />;
    case 'skip-lists':
    case 'skiplist':
      return <SkipListVisualizer />;
    case 'boyer-moore':
    case 'boyer':
      return <BoyerMooreVisualizer />;
    case 'tsp':
    case 'tsp-branch-bound':
      return <TspVisualizer />;
    default:
      return null;
  }
}
