import { useMemo } from 'react';
import './PerformanceGraph.css';

export function PerformanceGraph({
  data,
  xLabel = 'Input Size (n)',
  yLabel = 'Time (ms)',
  title,
  showPoints = true,
}) {
  if (!data || data.length === 0) {
    return (
      <div className="perf-graph-placeholder">
        <div className="perf-placeholder-content">
          <span className="perf-placeholder-icon">📊</span>
          <p className="perf-placeholder-text">Performance data not yet available</p>
          <p className="perf-placeholder-hint">
            Run experiments on your lab machine to generate timing measurements.
            Then add data points to display the performance graph.
          </p>
        </div>
      </div>
    );
  }

  const { points, margins, width, height, scaleX, scaleY, xMin, xMax, yMin, yMax } = useMemo(() => {
    const validPoints = data.filter((d) => typeof d.x === 'number' && typeof d.y === 'number');
    if (validPoints.length === 0) return { points: [] };

    const margins = { top: 30, right: 20, bottom: 40, left: 55 };
    const width = 520;
    const height = 280;
    const innerW = width - margins.left - margins.right;
    const innerH = height - margins.top - margins.bottom;

    const xMin = Math.min(...validPoints.map((d) => d.x));
    const xMax = Math.max(...validPoints.map((d) => d.x));
    const yMin = 0;
    const yMax = Math.max(...validPoints.map((d) => d.y)) * 1.15;

    const scaleX = (x) => margins.left + ((x - xMin) / (xMax - xMin || 1)) * innerW;
    const scaleY = (y) => margins.top + innerH - (y / (yMax || 1)) * innerH;

    return { points: validPoints, margins, width, height, scaleX, scaleY, xMin, xMax, yMin, yMax };
  }, [data]);

  if (!points.length) {
    return (
      <div className="perf-graph-placeholder">
        <div className="perf-placeholder-content">
          <p className="perf-placeholder-text">No valid data points</p>
        </div>
      </div>
    );
  }

  // Generate path for line
  const pathData = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`)
    .join(' ');

  // Axis tick generation
  const xTicks = useMemo(() => {
    const count = Math.min(6, points.length);
    return Array.from({ length: count }, (_, i) => {
      const val = xMin + (xMax - xMin) * (i / (count - 1));
      return { val, x: scaleX(val) };
    });
  }, [points, xMin, xMax, scaleX]);

  const yTicks = useMemo(() => {
    const count = 5;
    return Array.from({ length: count }, (_, i) => {
      const val = yMax * (1 - i / (count - 1));
      return { val, y: scaleY(val) };
    });
  }, [yMax, scaleY]);

  return (
    <div className="perf-graph-wrapper">
      {title && <h4 className="perf-graph-title">{title}</h4>}
      <div className="perf-graph-svg-container">
        <svg viewBox={`0 0 ${width} ${height}`} className="perf-graph-svg" role="img" aria-label={title || 'Performance graph'}>
          {/* Grid lines */}
          <g className="perf-grid">
            {xTicks.map((t, i) => (
              <line
                key={`xgrid-${i}`}
                x1={t.x}
                y1={margins.top}
                x2={t.x}
                y2={margins.top + height - margins.top - margins.bottom}
                className="perf-grid-line"
              />
            ))}
            {yTicks.map((t, i) => (
              <line
                key={`ygrid-${i}`}
                x1={margins.left}
                y1={t.y}
                x2={width - margins.right}
                y2={t.y}
                className="perf-grid-line"
              />
            ))}
          </g>

          {/* Axes */}
          <g className="perf-axes">
            <line
              x1={margins.left}
              y1={margins.top}
              x2={margins.left}
              y2={height - margins.bottom}
              className="perf-axis"
            />
            <line
              x1={margins.left}
              y1={height - margins.bottom}
              x2={width - margins.right}
              y2={height - margins.bottom}
              className="perf-axis"
            />
          </g>

          {/* X Axis Ticks & Labels */}
          <g className="perf-x-ticks">
            {xTicks.map((t, i) => (
              <g key={`xtick-${i}`}>
                <line
                  x1={t.x}
                  y1={height - margins.bottom}
                  x2={t.x}
                  y2={height - margins.bottom + 6}
                  className="perf-tick"
                />
                <text
                  x={t.x}
                  y={height - margins.bottom + 18}
                  className="perf-tick-label"
                  textAnchor="middle"
                >
                  {Number.isInteger(t.val) ? t.val : t.val.toFixed(1)}
                </text>
              </g>
            ))}
          </g>

          {/* Y Axis Ticks & Labels */}
          <g className="perf-y-ticks">
            {yTicks.map((t, i) => (
              <g key={`ytick-${i}`}>
                <line
                  x1={margins.left - 6}
                  y1={t.y}
                  x2={margins.left}
                  y2={t.y}
                  className="perf-tick"
                />
                <text
                  x={margins.left - 10}
                  y={t.y + 4}
                  className="perf-tick-label"
                  textAnchor="end"
                >
                  {t.val.toFixed(1)}
                </text>
              </g>
            ))}
          </g>

          {/* Axis Labels */}
          <text
            x={width / 2}
            y={height - 8}
            className="perf-axis-label"
            textAnchor="middle"
          >
            {xLabel}
          </text>
          <text
            x={12}
            y={height / 2}
            className="perf-axis-label"
            textAnchor="middle"
            transform={`rotate(-90, 12, ${height / 2})`}
          >
            {yLabel}
          </text>

          {/* Curve */}
          <path d={pathData} className="perf-curve" fill="none" />

          {/* Points */}
          {showPoints &&
            points.map((p, i) => (
              <circle
                key={`point-${i}`}
                cx={scaleX(p.x)}
                cy={scaleY(p.y)}
                r="4"
                className="perf-point"
              />
            ))}

          {/* Tooltip areas (for hover) */}
          {points.map((p, i) => (
            <rect
              key={`hit-${i}`}
              x={Math.max(margins.left, scaleX(p.x) - 12)}
              y={margins.top}
              width={24}
              height={height - margins.top - margins.bottom}
              fill="transparent"
              className="perf-hit-area"
              data-index={i}
              data-x={p.x}
              data-y={p.y}
            />
          ))}
        </svg>

        {/* Tooltip */}
        <div className="perf-tooltip" id="perf-tooltip" style={{ opacity: 0, pointerEvents: 'none' }}>
          <span className="perf-tooltip-label">n = <span className="perf-tooltip-x"></span></span>
          <span className="perf-tooltip-value">Time = <span className="perf-tooltip-y"></span> ms</span>
        </div>
      </div>

      {/* Legend if multiple series */}
      {data.length > 0 && data[0].series && (
        <div className="perf-legend">
          {[...new Set(data.map((d) => d.series))].map((s) => (
            <span key={s} className="perf-legend-item">
              <span className="perf-legend-dot" style={{ background: getSeriesColor(s) }} />
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// Simple color mapping for series
function getSeriesColor(series) {
  const colors = {
    Conventional: '#ff6b6b',
    Strassen: '#4ecdc4',
    'Branch & Bound': '#ffe66d',
    Brute: '#95e1d3',
  };
  return colors[series] || '#d4a800';
}
