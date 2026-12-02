import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { KEY_METRICS, type KeyMetric } from '../data/vistaData';

function AnimatedCounter({ metric }: { metric: KeyMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setDisplayValue(metric.value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(metric.value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(metric.value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, metric.value]);

  const formatted = metric.decimals
    ? displayValue.toFixed(metric.decimals).replace('.', ',')
    : Math.round(displayValue).toString();

  return (
    <div
      ref={ref}
      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13131E]/80 p-6 backdrop-blur-md"
    >
      <div className="font-mono text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
        <span>{formatted}</span>
        <span className="vista-gradient-text">{metric.suffix}</span>
      </div>
      <div className="mt-3">
        <div className="font-display text-base font-semibold text-white">
          {metric.label}
        </div>
        <p className="mt-1 text-sm text-slate-400">{metric.detail}</p>
      </div>
    </div>
  );
}

export function MetricsBar() {
  return (
    <section
      aria-label="Chiffres clés du réseau LED"
      className="relative z-10 border-b border-white/10 bg-[#0B0B12] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {KEY_METRICS.map((metric) => (
            <AnimatedCounter key={metric.id} metric={metric} />
          ))}
        </div>
      </div>
    </section>
  );
}
