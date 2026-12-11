import { useMemo, useState } from 'react';
import './interactives.css';

/* Shared bits ---------------------------------------------------------- */

function Panel({ title, children, hint }) {
  return (
    <div className="ix-panel">
      <div className="ix-panel-head">
        <span className="mono-label">{title}</span>
        {hint && <span className="ix-hint">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function Stepper({ step, setStep, total }) {
  return (
    <div className="ix-stepper">
      <button type="button" className="ix-btn" disabled={step <= 0} onClick={() => setStep(step - 1)}>
        ← Prev
      </button>
      <span className="ix-step-label">
        Step {step + 1} / {total}
      </span>
      <button type="button" className="ix-btn" disabled={step >= total - 1} onClick={() => setStep(step + 1)}>
        Next →
      </button>
      <button type="button" className="ix-btn ix-btn-ghost" onClick={() => setStep(0)}>
        ↺ Reset
      </button>
    </div>
  );
}

const fmt = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, ''));

/* 1. Master Theorem explorer ------------------------------------------ */

const MASTER_PRESETS = [
  { name: 'Merge Sort', a: 2, b: 2, fLabel: 'Θ(n)', fExp: 1, degree: -Infinity, logFactor: 0 },
  { name: 'Binary Search', a: 1, b: 2, fLabel: 'Θ(1)', fExp: 0, degree: -Infinity, logFactor: 0 },
  { name: 'Strassen', a: 7, b: 2, fLabel: 'Θ(n²)', fExp: 2, degree: -Infinity, logFactor: 0 },
  { name: 'T(n)=2T(n/2)+n log n', a: 2, b: 2, fLabel: 'Θ(n log n)', fExp: 1, degree: -Infinity, logFactor: 1 },
  { name: "Max. Subarray (D&C)", a: 2, b: 2, fLabel: 'Θ(n)', fExp: 1, degree: -Infinity, logFactor: 0 },
];

function MasterExplorer() {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = MASTER_PRESETS[presetIdx];

  const { caseLabel, result } = useMemo(() => {
    const logBA = Math.log(preset.a) / Math.log(preset.b);
    const leafExp = logBA; // g(n) = n^(log_b a)
    const diff = preset.fExp - leafExp;
    if (diff < -1e-9) {
      return { caseLabel: 'Case 1 — leaves dominate', result: `Θ(n^${fmt(leafExp)})`, logBA };
    }
    if (Math.abs(preset.fExp - leafExp) < 1e-9) {
      const k = preset.logFactor;
      return {
        caseLabel: `Case 2 — balanced (k=${k})`,
        result: `Θ(n^${fmt(leafExp)} · log^${k + 1} n)`,
        logBA,
      };
    }
    return {
      caseLabel: 'Case 3 — combine step dominates*',
      result: `Θ(${preset.fLabel})`,
      logBA,
    };
  }, [preset]);

  return (
    <Panel title="Interactive · Master Theorem explorer" hint="Pick a recurrence, read off the case">
      <div className="ix-presets">
        {MASTER_PRESETS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className={`ix-chip ${i === presetIdx ? 'ix-chip-active' : ''}`}
            onClick={() => setPresetIdx(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="ix-grid2">
        <div className="ix-stat">
          <span className="ix-stat-label">Recurrence</span>
          <span className="ix-math">T(n) = {preset.a}·T(n/{preset.b}) + {preset.fLabel}</span>
        </div>
        <div className="ix-stat">
          <span className="ix-stat-label">log_b a (leaf exponent)</span>
          <span className="ix-math">log_{preset.b}({preset.a}) ≈ {caseLog(preset)}</span>
        </div>
        <div className="ix-stat">
          <span className="ix-stat-label">Leaf term g(n)</span>
          <span className="ix-math">n^({caseLog(preset)})</span>
        </div>
        <div className="ix-stat ix-stat-accent">
          <span className="ix-stat-label">{caseLabel}</span>
          <span className="ix-math ix-math-lg">T(n) = {result}</span>
        </div>
      </div>
      <p className="ix-note">
        *Case 3 additionally requires the regularity condition a·f(n/b) ≤ c·f(n) for some c &lt; 1. Try
        “2T(n/2) + n log n” to see Case 2 with k=1 → Θ(n log²n).
      </p>
    </Panel>
  );

  function caseLog(p) {
    const v = Math.log(p.a) / Math.log(p.b);
    return Number.isInteger(v) ? String(v) : v.toFixed(3);
  }
}

/* 2. Strassen explorer -------------------------------------------------- */

function mul2(A, B) {
  return [
    A[0] * B[0] + A[1] * B[2],
    A[0] * B[1] + A[1] * B[3],
    A[2] * B[0] + A[3] * B[2],
    A[2] * B[1] + A[3] * B[3],
  ];
}

function strassenSteps(A, B) {
  const [a11, a12, a21, a22] = A;
  const [b11, b12, b21, b22] = B;
  const M1 = (a11 + a22) * (b11 + b22);
  const M2 = (a21 + a22) * b11;
  const M3 = a11 * (b12 - b22);
  const M4 = a22 * (b21 - b11);
  const M5 = (a11 + a12) * b22;
  const M6 = (a21 - a11) * (b11 + b12);
  const M7 = (a12 - a22) * (b21 + b22);
  const C = [M1 + M4 - M5 + M7, M3 + M5, M2 + M4, M1 - M2 + M3 + M6];
  return { M: [M1, M2, M3, M4, M5, M6, M7], C };
}

function Matrix({ values, label, highlight }) {
  return (
    <div className="ix-matrix-wrap">
      <span className="ix-matrix-label">{label}</span>
      <div className="ix-matrix">
        {[0, 1].map((r) =>
          [0, 1].map((c) => {
            const idx = r * 2 + c;
            const hot = highlight && highlight.includes(idx);
            return (
              <span key={idx} className={`ix-cell ${hot ? 'ix-cell-hot' : ''}`}>
                {values[idx]}
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}

function StrassenExplorer() {
  const [A, setA] = useState([1, 2, 3, 4]);
  const [B, setB] = useState([5, 6, 7, 8]);
  const [step, setStep] = useState(0);

  const { M, C } = useMemo(() => strassenSteps(A, B), [A, B]);
  const naive = useMemo(() => mul2(A, B), [A, B]);
  const naiveMults = 8;
  const shownMults = step === 0 ? 0 : step >= 8 ? 7 : step;
  const totalSteps = 9; // 0 intro, 1..7 products, 8 result

  const setVal = (arr, setArr, i, v) => {
    const next = [...arr];
    next[i] = Math.max(-9, Math.min(9, Number(v) || 0));
    setArr(next);
    setStep(0);
  };

  const inputRow = (values, setArr, label) => (
    <div className="ix-input-row">
      <span className="ix-input-label">{label}</span>
      {values.map((v, i) => (
        <label key={i} className="ix-num">
          <span className="sr-only">{`${label} entry ${i + 1}`}</span>
          <input
            type="number"
            min={-9}
            max={9}
            value={v}
            onChange={(e) => setVal(values, setArr, i, e.target.value)}
          />
        </label>
      ))}
    </div>
  );

  const productLabels = [
    'M1 = (a11+a22)(b11+b22)',
    'M2 = (a21+a22)·b11',
    'M3 = a11·(b12−b22)',
    'M4 = a22·(b21−b11)',
    'M5 = (a11+a12)·b22',
    'M6 = (a21−a11)(b11+b12)',
    'M7 = (a12−a22)(b21+b22)',
  ];

  return (
    <Panel title="Interactive · Strassen 2×2" hint="Edit entries (−9…9), step through M1…M7">
      {inputRow(A, setA, 'A')}
      {inputRow(B, setB, 'B')}
      <Stepper step={step} setStep={setStep} total={totalSteps} />
      <div className="ix-flow">
        <Matrix values={A} label="A" />
        <span className="ix-op">×</span>
        <Matrix values={B} label="B" />
        <span className="ix-op">=</span>
        {step < 8 ? (
          <div className="ix-pending">
            <span className="ix-pending-label">C = ?</span>
            <span className="ix-pending-sub">compute all 7 products first</span>
          </div>
        ) : (
          <Matrix values={C} label="C (Strassen)" />
        )}
      </div>
      <div className="ix-products">
        {productLabels.map((label, i) => (
          <div
            key={label}
            className={`ix-product ${step > i ? 'ix-product-done' : ''} ${step === i + 1 ? 'ix-product-active' : ''}`}
          >
            <span>{label}</span>
            <strong>{step > i ? `= ${M[i]}` : '…'}</strong>
          </div>
        ))}
      </div>
      <div className="ix-grid2">
        <div className="ix-stat">
          <span className="ix-stat-label">Multiplications used</span>
          <span className="ix-math">
            Strassen {shownMults} / 7 · Naïve {naiveMults} / 8
          </span>
        </div>
        <div className="ix-stat ix-stat-accent">
          <span className="ix-stat-label">Naïve check C</span>
          <span className="ix-math">[[${naive[0]}, ${naive[1]}], [${naive[2]}, ${naive[3]}]]</span>
        </div>
      </div>
      <p className="ix-note">
        At 2×2 there is no recursion yet — the saving is counted in multiplications; additions (18) are
        cheaper than a multiplication at scale, which is exactly why the recursion wins for large n.
      </p>
    </Panel>
  );
}

/* 3. Combinatorial explorer -------------------------------------------- */

function nextPermutation(p) {
  const a = [...p];
  let i = a.length - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i < 0) return null;
  let j = a.length - 1;
  while (a[j] <= a[i]) j--;
  [a[i], a[j]] = [a[j], a[i]];
  for (let l = i + 1, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
  return a;
}

function allCombinations(n, k) {
  const out = [];
  const idx = Array.from({ length: k }, (_, i) => i + 1);
  for (;;) {
    out.push([...idx]);
    let i = k - 1;
    while (i >= 0 && idx[i] === n - k + i + 1) i--;
    if (i < 0) break;
    idx[i]++;
    for (let j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function permutationsOf(items) {
  if (items.length <= 1) return [items];
  const out = [];
  items.forEach((item, i) => {
    const rest = [...items.slice(0, i), ...items.slice(i + 1)];
    permutationsOf(rest).forEach((p) => out.push([item, ...p]));
  });
  return out;
}

function CombinatorialExplorer() {
  const [mode, setMode] = useState('perm');
  const [n, setN] = useState(3);
  const [k, setK] = useState(2);
  const [step, setStep] = useState(0);

  const items = useMemo(
    () => Array.from({ length: n }, (_, i) => i + 1),
    [n],
  );

  const sequence = useMemo(() => {
    if (mode === 'perm') return permutationsOf(items).map((p) => p.join(' '));
    if (mode === 'comb') {
      const kk = Math.min(k, n);
      return allCombinations(n, kk).map((c) => `{${c.join(', ')}}`);
    }
    // subsets (binary counting order)
    const out = [];
    for (let mask = 0; mask < 1 << n; mask++) {
      const sub = items.filter((_, i) => mask & (1 << i));
      out.push(sub.length ? `{${sub.join(', ')}}` : '∅');
    }
    return out;
  }, [mode, items, k, n]);

  const total = sequence.length;
  const current = sequence[Math.min(step, total - 1)] ?? '—';
  const clampedK = Math.min(k, n);

  return (
    <Panel title="Interactive · Combinatorial generation" hint="Permutations · combinations · subsets">
      <div className="ix-presets" role="tablist" aria-label="Generation mode">
        {[
          ['perm', 'Permutations'],
          ['comb', 'Combinations'],
          ['sub', 'Subsets'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            className={`ix-chip ${mode === id ? 'ix-chip-active' : ''}`}
            onClick={() => {
              setMode(id);
              setStep(0);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="ix-controls">
        <label>
          n = {n}
          <input
            type="range"
            min={2}
            max={mode === 'sub' ? 5 : 5}
            value={n}
            onChange={(e) => {
              setN(Number(e.target.value));
              setStep(0);
            }}
          />
        </label>
        {mode === 'comb' && (
          <label>
            k = {clampedK}
            <input
              type="range"
              min={1}
              max={n}
              value={clampedK}
              onChange={(e) => {
                setK(Number(e.target.value));
                setStep(0);
              }}
            />
          </label>
        )}
      </div>
      <Stepper step={Math.min(step, total - 1)} setStep={(s) => setStep(Math.max(0, Math.min(s, total - 1)))} total={total} />
      <div className="ix-big-output" aria-live="polite">
        {current}
      </div>
      <div className="ix-grid3">
        <div className="ix-stat">
          <span className="ix-stat-label">Mode</span>
          <span className="ix-math">
            {mode === 'perm' ? 'n!' : mode === 'comb' ? 'C(n,k)' : '2ⁿ'}
          </span>
        </div>
        <div className="ix-stat">
          <span className="ix-stat-label">Total objects</span>
          <span className="ix-math">{total}</span>
        </div>
        <div className="ix-stat ix-stat-accent">
          <span className="ix-stat-label">Index</span>
          <span className="ix-math">
            {Math.min(step, total - 1) + 1} of {total}
          </span>
        </div>
      </div>
    </Panel>
  );
}

/* 4. Topological sort explorer ----------------------------------------- */

const TOPO_GRAPH = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F'],
  edges: [
    ['A', 'C'],
    ['A', 'D'],
    ['B', 'C'],
    ['D', 'E'],
    ['E', 'F'],
    ['F', 'C'],
  ],
  cyclicEdges: [
    ['A', 'C'],
    ['C', 'B'],
    ['B', 'D'],
    ['D', 'C'],
  ],
};

function topoTrace(graph) {
  const adj = new Map(graph.nodes.map((v) => [v, []]));
  graph.edges.forEach(([u, v]) => adj.get(u).push(v));
  const color = new Map(graph.nodes.map((v) => [v, 0])); // 0 white 1 gray 2 black
  const order = [];
  const steps = [];
  let cycle = false;

  const finish = (u) => order.unshift(u);
  function dfs(u) {
    color.set(u, 1);
    steps.push({ type: 'visit', node: u, order: [...order] });
    for (const v of adj.get(u)) {
      if (color.get(v) === 1) {
        cycle = true;
        steps.push({ type: 'cycle', edge: [u, v], order: [...order] });
      } else if (color.get(v) === 0) {
        dfs(v);
      }
    }
    color.set(u, 2);
    finish(u);
    steps.push({ type: 'finish', node: u, order: [...order] });
  }
  for (const v of graph.nodes) if (color.get(v) === 0) dfs(v);
  return { steps, order, cycle };
}

function TopoExplorer() {
  const [variant, setVariant] = useState('dag');
  const [step, setStep] = useState(0);
  const graph = variant === 'dag' ? TOPO_GRAPH : { nodes: TOPO_GRAPH.nodes.slice(0, 4), edges: TOPO_GRAPH.cyclicEdges };
  const { steps, order, cycle } = useMemo(() => topoTrace(graph), [graph]);
  const current = steps[Math.min(step, steps.length - 1)] ?? { type: 'visit', order: [] };
  const total = steps.length;

  const desc =
    current.type === 'visit'
      ? `DFS visits ${current.node} (gray) — exploring its outgoing edges.`
      : current.type === 'finish'
        ? `${current.node} finishes → prepend to the order: [${current.order.join(', ')}].`
        : `Back edge ${current.edge.join(' → ')} found (gray target) — the graph has a cycle; no topological order exists.`;

  return (
    <Panel title="Interactive · Topological sort by DFS" hint="Prepend on finish = decreasing finish times">
      <div className="ix-presets">
        <button
          type="button"
          className={`ix-chip ${variant === 'dag' ? 'ix-chip-active' : ''}`}
          onClick={() => {
            setVariant('dag');
            setStep(0);
          }}
        >
          DAG (valid order)
        </button>
        <button
          type="button"
          className={`ix-chip ${variant === 'cycle' ? 'ix-chip-active' : ''}`}
          onClick={() => {
            setVariant('cycle');
            setStep(0);
          }}
        >
          Cyclic (no order)
        </button>
      </div>
      <Stepper step={Math.min(step, total - 1)} setStep={(s) => setStep(Math.max(0, Math.min(s, total - 1)))} total={total} />
      <p className="ix-desc" aria-live="polite">{desc}</p>
      <div className="ix-order-row">
        <span className="ix-stat-label">Current order</span>
        <div className="ix-order">
          {current.order.length === 0 ? (
            <span className="ix-order-empty">(empty — nothing finished yet)</span>
          ) : (
            current.order.map((v, i) => (
              <span key={`${v}-${i}`} className="ix-order-chip">
                {v}
              </span>
            ))
          )}
        </div>
      </div>
      <div className="ix-grid2">
        <div className="ix-stat">
          <span className="ix-stat-label">Final order</span>
          <span className="ix-math">{cycle ? '— (cycle detected)' : `[${order.join(', ')}]`}</span>
        </div>
        <div className={`ix-stat ${cycle ? 'ix-stat-danger' : 'ix-stat-accent'}`}>
          <span className="ix-stat-label">Edges</span>
          <span className="ix-math">{graph.edges.map(([u, v]) => `${u}→${v}`).join('  ')}</span>
        </div>
      </div>
    </Panel>
  );
}

/* 5. Skip list explorer ------------------------------------------------- */

function buildSkipList(keys, rng) {
  // rng: () => [0,1) — pass seeded-ish deterministic sequence via Math.random fallback
  const levelsMap = new Map();
  keys.forEach((key) => {
    let h = 1;
    while (rng() < 0.5 && h < 4) h++;
    levelsMap.set(key, h);
  });
  const maxLevel = Math.max(...levelsMap.values(), 1);
  const rows = [];
  for (let level = maxLevel - 1; level >= 0; level--) {
    const rowKeys = keys.filter((k) => levelsMap.get(k) > level);
    rows.push({ level, keys: rowKeys });
  }
  return { rows, levelsMap, maxLevel };
}

const SKIP_KEYS = [10, 20, 25, 30, 35, 40];
const SKIP_HEIGHTS = { 10: 3, 20: 2, 25: 1, 30: 2, 35: 1, 40: 2 };

function SkipListExplorer() {
  const [buildSeed, setBuildSeed] = useState(0);
  const [target, setTarget] = useState(25);
  const [step, setStep] = useState(0);

  const { rows } = useMemo(() => {
    if (buildSeed === 0) {
      const maxLevel = 3;
      const r = [];
      for (let level = maxLevel; level >= 0; level--) {
        r.push({ level, keys: SKIP_KEYS.filter((k) => SKIP_HEIGHTS[k] > level) });
      }
      return { rows: r };
    }
    // deterministic pseudo-random heights for rebuilds
    let s = buildSeed * 7919 + 13;
    const rng = () => {
      s = (s * 1103515245 + 12345) % 2147483648;
      return s / 2147483648;
    };
    return buildSkipList(SKIP_KEYS, rng);
  }, [buildSeed]);

  const trace = useMemo(() => {
    const steps = [{ level: rows[0]?.level ?? 0, at: null, note: `Start at head, top level ${rows[0]?.level ?? 0}. Searching for ${target}.`, kind: 'start' }];
    let current = null; // key we're standing on (null = head)
    for (const row of rows) {
      const candidates = row.keys.filter((k) => current === null || k > current);
      let moved = false;
      for (const k of candidates) {
        if (k < target) {
          current = k;
          moved = true;
          steps.push({ level: row.level, at: k, note: `L${row.level}: ${k} < ${target} → advance to ${k}.`, kind: 'move' });
        } else break;
      }
      if (current !== target) {
        steps.push({
          level: row.level,
          at: current,
          note:
            `L${row.level}: next key ≥ ${target} or level ends → drop a level at ${current ?? 'head'}.`,
          kind: 'drop',
        });
      } else {
        steps.push({ level: row.level, at: current, note: `Found ${target} at level ${row.level}.`, kind: 'found' });
        break;
      }
      void moved;
    }
    const last = steps[steps.length - 1];
    if (last.kind !== 'found') {
      steps.push({ level: 0, at: current, note: `Level 0 exhausted — ${target} ${SKIP_KEYS.includes(target) ? 'found' : 'not present'}.`, kind: 'end' });
    }
    return steps;
  }, [rows, target]);

  const cur = trace[Math.min(step, trace.length - 1)];

  return (
    <Panel title="Interactive · Skip list search" hint="Drop levels instead of scanning">
      <div className="ix-controls">
        <label className="ix-select-label">
          Search for
          <select value={target} onChange={(e) => { setTarget(Number(e.target.value)); setStep(0); }}>
            {SKIP_KEYS.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="ix-btn"
          onClick={() => { setBuildSeed((s) => s + 1); setStep(0); }}
        >
          ↻ Rebuild (new random heights)
        </button>
      </div>
      <Stepper step={Math.min(step, trace.length - 1)} setStep={(s) => setStep(Math.max(0, Math.min(s, trace.length - 1)))} total={trace.length} />
      <p className="ix-desc" aria-live="polite">{cur?.note}</p>
      <div className="ix-skip-rows">
        {rows.map((row) => (
          <div key={row.level} className="ix-skip-row">
            <span className="ix-skip-level">L{row.level}</span>
            <span className="ix-skip-head">head</span>
            {row.keys.map((k) => {
              const active = cur?.at === k && cur?.level === row.level;
              const isTarget = k === target;
              return (
                <span
                  key={k}
                  className={`ix-skip-node ${active ? 'ix-skip-active' : ''} ${isTarget ? 'ix-skip-target' : ''}`}
                >
                  {k}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="ix-note">
        Heights are geometric (p = ½): each element is promoted with probability ½ per level, so expected
        height is O(log n) — rebuild to see a different lane layout.
      </p>
    </Panel>
  );
}

/* 6. Boyer–Moore explorer ---------------------------------------------- */

function boyerTrace(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  const last = {};
  for (let i = 0; i < m; i++) last[pattern[i]] = i;
  const steps = [];
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && pattern[j] === text[s + j]) j--;
    if (j < 0) {
      steps.push({ s, j, match: true, shift: 1, note: `Full match at index ${s} — report & shift by 1.` });
      s += 1;
    } else {
      const bad = text[s + j];
      const shift = Math.max(1, j - (last[bad] ?? -1));
      steps.push({
        s,
        j,
        match: false,
        shift,
        note:
          `Mismatch at P[${j}]='${pattern[j]}' vs T='${bad}' → shift +${shift} (bad-character rule).`,
      });
      s += shift;
    }
    if (steps.length > 40) break;
  }
  return steps;
}

function BoyerExplorer() {
  const [text, setText] = useState('ABABDABACDABABCABAB');
  const [pattern, setPattern] = useState('ABABCABAB');
  const [step, setStep] = useState(0);

  const steps = useMemo(() => boyerTrace(text || '', pattern || 'x'), [text, pattern]);
  const cur = steps[Math.min(step, steps.length - 1)];
  const done = step >= steps.length - 1 && steps.length > 0;

  const renderRow = (str, isPatternSource, base) =>
    str.split('').map((ch, i) => {
      const idx = isPatternSource ? base + i : i;
      let cls = 'ix-char';
      if (isPatternSource && cur) {
        if (idx === cur.s + cur.j && !cur.match) cls += ' ix-char-bad';
        else if (idx >= cur.s && idx < cur.s + cur.j) cls += ' ix-char-good';
        else if (cur.match && idx >= cur.s && idx < cur.s + pattern.length) cls += ' ix-char-match';
      }
      return (
        <span key={i} className={cls}>
          {ch}
        </span>
      );
    });

  return (
    <Panel title="Interactive · Boyer–Moore (bad-character)" hint="Compare right-to-left, shift on mismatch">
      <div className="ix-controls ix-controls-stack">
        <label>
          Text
          <input
            type="text"
            value={text}
            onChange={(e) => { setText(e.target.value.toUpperCase().slice(0, 24)); setStep(0); }}
          />
        </label>
        <label>
          Pattern
          <input
            type="text"
            value={pattern}
            onChange={(e) => { setPattern(e.target.value.toUpperCase().slice(0, 12) || 'A'); setStep(0); }}
          />
        </label>
      </div>
      <Stepper step={Math.min(step, Math.max(steps.length - 1, 0))} setStep={(s) => setStep(Math.max(0, Math.min(s, steps.length - 1)))} total={Math.max(steps.length, 1)} />
      <p className="ix-desc" aria-live="polite">
        {cur ? cur.note : 'Nothing to compare yet.'} {done && 'Search finished.'}
      </p>
      <div className="ix-bm">
        <div className="ix-bm-row">
          <span className="ix-bm-label">T</span>
          <div className="ix-bm-track">{renderRow(text || ' ', false, 0)}</div>
        </div>
        <div className="ix-bm-row">
          <span className="ix-bm-label">P</span>
          <div
            className="ix-bm-track ix-bm-track-pattern"
            style={{ '--bm-offset': `${cur ? cur.s : 0}ch` }}
          >
            {cur && <span className="ix-bm-spacer" style={{ width: `${cur.s}ch` }} aria-hidden="true" />}
            {renderRow(pattern, true, cur ? cur.s : 0)}
          </div>
        </div>
      </div>
      <div className="ix-legend">
        <span><i className="ix-dot ix-dot-good" /> matched suffix</span>
        <span><i className="ix-dot ix-dot-bad" /> mismatch</span>
        <span><i className="ix-dot ix-dot-match" /> full match</span>
      </div>
    </Panel>
  );
}

/* 7. TSP branch-and-bound explorer -------------------------------------- */

const TSP_CITIES = ['A', 'B', 'C', 'D'];
const TSP_DIST = {
  AB: 10, AC: 15, AD: 20,
  BC: 35, BD: 25,
  CD: 30,
};
const tspCost = (a, b) => TSP_DIST[a < b ? a + b : b + a] ?? 0;

function tspBound(path, unvisited) {
  const start = TSP_CITIES[0];
  let cost = 0;
  for (let i = 0; i + 1 < path.length; i++) cost += tspCost(path[i], path[i + 1]);
  if (unvisited.length === 0) return cost + tspCost(path[path.length - 1], start);
  const lb = cost;
  const last = path[path.length - 1];
  const minOut = (from, options) => Math.min(...options.map((to) => tspCost(from, to)));
  let extra = minOut(last, unvisited);
  const remaining = [...unvisited];
  const nodes = [...remaining];
  for (const node of nodes) {
    const opts = remaining.filter((x) => x !== node);
    const targets = opts.length ? [...opts, start] : [start];
    extra += minOut(node, targets);
  }
  return lb + extra;
}

function tspLeafCost(path) {
  let cost = 0;
  for (let i = 0; i + 1 < path.length; i++) cost += tspCost(path[i], path[i + 1]);
  return cost + tspCost(path[path.length - 1], TSP_CITIES[0]);
}

function tspTrace() {
  const steps = [];
  let best = Infinity;
  let bestPath = null;
  function visit(path) {
    const unvisited = TSP_CITIES.filter((c) => !path.includes(c));
    const bound = tspBound(path, unvisited);
    if (bound >= best) {
      steps.push({ path: [...path], bound, best, action: 'prune', note: `LB ${bound} ≥ best ${best} → prune this subtree.` });
      return;
    }
    if (unvisited.length === 0) {
      const total = tspLeafCost(path);
      if (total < best) {
        best = total;
        bestPath = [...path];
        steps.push({ path: [...path], bound: total, best, action: 'leaf-best', note: `Complete tour ${path.join('→')}→A costs ${total} — new incumbent.` });
      } else {
        steps.push({ path: [...path], bound: total, best, action: 'leaf', note: `Complete tour costs ${total} — does not beat incumbent ${best}.` });
      }
      return;
    }
    steps.push({ path: [...path], bound, best, action: 'expand', note: `Path ${path.join('→')} · LB ${bound} < best ${best === Infinity ? '∞' : best} → expand.` });
    for (const c of unvisited) visit([...path, c]);
  }
  visit([TSP_CITIES[0]]);
  return { steps, best, bestPath };
}

function TspExplorer() {
  const [step, setStep] = useState(0);
  const { steps, best, bestPath } = useMemo(() => tspTrace(), []);
  const cur = steps[Math.min(step, steps.length - 1)] ?? steps[0];
  const start = TSP_CITIES[0];

  return (
    <Panel title="Interactive · TSP branch & bound (4 cities)" hint="DFS with a lower-bound prune">
      <Stepper step={Math.min(step, steps.length - 1)} setStep={(s) => setStep(Math.max(0, Math.min(s, steps.length - 1)))} total={steps.length} />
      <p className="ix-desc" aria-live="polite">{cur?.note}</p>
      <div className="ix-tree">
        {steps.slice(0, Math.min(step, steps.length - 1) + 1).map((s, i) => (
          <div
            key={i}
            className={`ix-tree-node ix-tree-${s.action} ${i === Math.min(step, steps.length - 1) ? 'ix-tree-current' : ''}`}
            style={{ '--depth': `${s.path.length - 1}` }}
          >
            <span>
              {s.path.join(' → ')}
              {s.action === 'leaf' || s.action === 'leaf-best' ? ` → ${start}` : ' …'}
            </span>
            <span className="ix-tree-meta">
              LB {s.action === 'leaf' || s.action === 'leaf-best' ? tspLeafCost(s.path) : s.bound}
              {s.action === 'prune' ? ' · pruned' : ''}
              {s.action === 'leaf-best' ? ' · ★ incumbent' : ''}
            </span>
          </div>
        ))}
      </div>
      <div className="ix-grid2">
        <div className="ix-stat">
          <span className="ix-stat-label">Incumbent best</span>
          <span className="ix-math">{cur?.best === Infinity ? 'none yet' : cur?.best}</span>
        </div>
        <div className="ix-stat ix-stat-accent">
          <span className="ix-stat-label">Optimal tour (final)</span>
          <span className="ix-math">{bestPath ? `${bestPath.join('→')}→A = ${best}` : '—'}</span>
        </div>
      </div>
      <p className="ix-note">
        Distances: {Object.entries(TSP_DIST).map(([k, v]) => `${k}=${v}`).join(' · ')}. The bound here is the
        elementary min-outgoing-edge bound; stronger (MST/assignment) bounds prune more on larger instances.
      </p>
    </Panel>
  );
}

/* Registry ------------------------------------------------------------- */

export function TopicInteractive({ kind }) {
  switch (kind) {
    case 'master-explorer':
      return <MasterExplorer />;
    case 'strassen-explorer':
      return <StrassenExplorer />;
    case 'combinatorial-explorer':
      return <CombinatorialExplorer />;
    case 'topo-explorer':
      return <TopoExplorer />;
    case 'skiplist-explorer':
      return <SkipListExplorer />;
    case 'boyer-explorer':
      return <BoyerExplorer />;
    case 'tsp-explorer':
      return <TspExplorer />;
    default:
      return null;
  }
}
