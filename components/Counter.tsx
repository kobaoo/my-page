"use client";

import { useEffect, useRef } from "react";

type CounterProps = {
  value: number;
  decimals?: number;
};

// Число "набегает" от 0 до value, когда счётчик появляется на экране.
// Меняем textContent напрямую, а не через useState: так React не
// перерисовывает компонент 60 раз в секунду — меньше работы, нет лагов.
export default function Counter({ value, decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const duration = 1400;
    el.textContent = (0).toFixed(decimals);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic: быстро в начале, плавно в конце
          el.textContent = (value * eased).toFixed(decimals);
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, decimals]);

  // На сервере сразу рендерим итоговое значение — его увидят поисковики и браузеры без JS
  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
    </span>
  );
}
