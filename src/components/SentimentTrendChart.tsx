import React, {useId, useState} from 'react';
import {motion} from 'motion/react';
import {TrendPoint} from '../types/crisis';

interface SentimentTrendChartProps {
  data: TrendPoint[];
  compact?: boolean;
  title?: string;
}

export const SentimentTrendChart: React.FC<SentimentTrendChartProps> = ({
  data,
  compact = false,
  title = 'Tren Sentimen Publik (7 hari terakhir)',
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const uid = useId().replace(/:/g, '');

  const width = 580;
  const height = compact ? 195 : 250;
  const padLeft = 42;
  const padRight = 22;
  const padTop = 20;
  const padBottom = 34;

  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const getX = (idx: number) => {
    if (data.length <= 1) return padLeft;
    return padLeft + (idx / (data.length - 1)) * plotWidth;
  };

  const getY = (value: number) => {
    const clamped = Math.max(0, Math.min(100, value));
    return padTop + plotHeight - (clamped / 100) * plotHeight;
  };

  // Smooth cubic bezier spline between consecutive points
  const buildSmoothPath = (key: 'positif' | 'netral' | 'negatif') => {
    if (data.length === 0) return '';
    const pts = data.map((p, i) => ({x: getX(i), y: getY(p[key])}));
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;

    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(2);
      d += ` C ${cx} ${p0.y.toFixed(2)}, ${cx} ${p1.y.toFixed(2)}, ${p1.x.toFixed(
        2
      )} ${p1.y.toFixed(2)}`;
    }
    return d;
  };

  const buildAreaPath = (key: 'positif' | 'netral' | 'negatif') => {
    const linePath = buildSmoothPath(key);
    if (!linePath || data.length === 0) return '';
    const lastX = getX(data.length - 1).toFixed(2);
    const firstX = getX(0).toFixed(2);
    const baseY = (padTop + plotHeight).toFixed(2);
    return `${linePath} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const negPath = buildSmoothPath('negatif');
  const posPath = buildSmoothPath('positif');
  const neuPath = buildSmoothPath('netral');

  const yTicks = [0, 20, 40, 60, 80, 100];
  const thresholdY = getY(60);
  const activePoint =
    hoverIndex !== null ? data[hoverIndex] : data[data.length - 1];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 bg-red-500 inline-block rounded-full"
              aria-hidden="true"
            />
            <span>Negatif</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 bg-cyan-500 inline-block rounded-full"
              aria-hidden="true"
            />
            <span>Positif</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 bg-indigo-400 inline-block rounded-full"
              aria-hidden="true"
            />
            <span>Netral</span>
          </span>
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id={`negGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id={`posGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  className="stroke-slate-200/80 dark:stroke-slate-800"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono tabular-nums"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* 60% Crisis Threshold Line */}
          <line
            x1={padLeft}
            y1={thresholdY}
            x2={width - padRight}
            y2={thresholdY}
            stroke="#EF4444"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            opacity={0.75}
          />
          <text
            x={width - padRight}
            y={thresholdY - 6}
            textAnchor="end"
            className="fill-red-600 dark:fill-red-400 text-[10px] font-medium"
          >
            Batas Krisis 60%
          </text>

          {/* Soft Area Fills */}
          <path d={buildAreaPath('positif')} fill={`url(#posGrad-${uid})`} />
          <path d={buildAreaPath('negatif')} fill={`url(#negGrad-${uid})`} />

          {/* Base Animated Curves */}
          <motion.path
            d={neuPath}
            fill="none"
            stroke="#818CF8"
            strokeWidth="1.75"
            strokeLinecap="round"
            initial={{pathLength: 0, opacity: 0.4}}
            animate={{pathLength: 1, opacity: 0.85}}
            transition={{duration: 0.9, ease: 'easeOut'}}
          />
          <motion.path
            d={posPath}
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2.25"
            strokeLinecap="round"
            initial={{pathLength: 0, opacity: 0.5}}
            animate={{pathLength: 1, opacity: 1}}
            transition={{duration: 0.95, ease: 'easeOut'}}
          />
          <motion.path
            d={negPath}
            fill="none"
            stroke="#EF4444"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{pathLength: 0, opacity: 0.5}}
            animate={{pathLength: 1, opacity: 1}}
            transition={{duration: 1.0, ease: 'easeOut'}}
          />

          {/* Flowing Stream Pulse Overlays between trend points */}
          <path
            d={posPath}
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="animate-flow-stream pointer-events-none"
            opacity={0.85}
          />
          <path
            d={negPath}
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="2.75"
            strokeLinecap="round"
            className="animate-flow-stream pointer-events-none"
            opacity={0.9}
          />

          {/* Flowing Luminous Tracer Particles traveling along the curves */}
          {negPath && (
            <circle r="3.5" fill="#EF4444" opacity="0.95">
              <animateMotion dur="4.2s" repeatCount="indefinite" path={negPath} />
            </circle>
          )}
          {posPath && (
            <circle r="3" fill="#06B6D4" opacity="0.9">
              <animateMotion
                dur="4.8s"
                begin="0.8s"
                repeatCount="indefinite"
                path={posPath}
              />
            </circle>
          )}

          {/* Hover guide line */}
          {hoverIndex !== null && (
            <line
              x1={getX(hoverIndex)}
              y1={padTop}
              x2={getX(hoverIndex)}
              y2={height - padBottom}
              className="stroke-blue-500 dark:stroke-sky-400"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          )}

          {/* Data Points & X-axis labels */}
          {data.map((point, idx) => {
            const x = getX(idx);
            const isActive = hoverIndex === idx;
            return (
              <g key={point.dateLabel}>
                <circle
                  cx={x}
                  cy={getY(point.negatif)}
                  r={isActive ? 5.5 : 3.5}
                  className="fill-red-500 stroke-white dark:stroke-slate-900 transition-all"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x}
                  cy={getY(point.positif)}
                  r={isActive ? 5 : 3}
                  className="fill-cyan-500 stroke-white dark:stroke-slate-900 transition-all"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x}
                  cy={getY(point.netral)}
                  r={isActive ? 4.5 : 2.75}
                  className="fill-indigo-400 stroke-white dark:stroke-slate-900 transition-all"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={height - 8}
                  textAnchor="middle"
                  className={`text-[10px] font-mono ${
                    isActive
                      ? 'fill-blue-600 dark:fill-sky-400 font-semibold'
                      : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {point.dateLabel}
                </text>
                <rect
                  x={x - plotWidth / (data.length * 2)}
                  y={padTop}
                  width={plotWidth / data.length}
                  height={plotHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(idx)}
                  onMouseLeave={() => setHoverIndex(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Summary bar */}
      {activePoint && (
        <div className="mt-2 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-medium text-slate-800 dark:text-slate-200">
            Titik Pantauan:{' '}
            <span className="font-mono">
              {activePoint.fullDateLabel ?? activePoint.dateLabel}
            </span>
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums font-mono">
            <span className="text-red-600 dark:text-red-400 font-semibold">
              Negatif {activePoint.negatif}%
            </span>
            <span className="text-cyan-700 dark:text-cyan-400 font-medium">
              Positif {activePoint.positif}%
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">
              Netral {activePoint.netral}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
