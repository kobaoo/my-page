"use client";

import { useEffect, useRef } from "react";
import { container } from "@/lib/layout";

type TimelineProps = {
  children: React.ReactNode; // секции, вдоль которых идёт линия
};

// Секция считается "открытой", когда её верх поднялся выше этой линии.
// 0.4 = 40% высоты экрана от верха, то есть чуть выше середины.
// Меньше число — точки загораются позже, больше — раньше.
const ACTIVATE_RATIO = 0.4;

// Вертикальная линия слева вдоль секций "Обо мне" → "Контакты".
// Точка секции (data-timeline-node в Section.tsx) загорается, когда верх
// секции поднялся чуть выше середины экрана. Цветная заливка линии не ползёт за скроллом,
// а плавно "дорастает" до последней загоревшейся точки (CSS transition).
export default function Timeline({ children }: TimelineProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    const fill = fillRef.current;
    if (!wrap || !rail || !fill) return;

    const nodes = Array.from(wrap.querySelectorAll<HTMLElement>("[data-timeline-node]"));
    let scheduled = false;
    let lastActive = -2; // чтобы не трогать DOM, если ничего не поменялось

    function update() {
      scheduled = false;

      // Последняя секция может так и не доехать до верха — страница кончится раньше.
      // Поэтому внизу страницы считаем открытыми все секции.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      const activateAt = window.innerHeight * ACTIVATE_RATIO;
      let active = -1; // индекс последней "открытой" секции
      nodes.forEach((node, i) => {
        const section = node.closest("section");
        if (atBottom || (section && section.getBoundingClientRect().top <= activateAt)) {
          active = i;
        }
      });

      if (active === lastActive) return;
      lastActive = active;

      nodes.forEach((node, i) => {
        node.dataset.active = String(i <= active);
      });

      // Заливка до центра последней загоревшейся точки
      if (active < 0) {
        fill!.style.transform = "scaleY(0)";
      } else {
        const railRect = rail!.getBoundingClientRect();
        const nodeRect = nodes[active].getBoundingClientRect();
        const height = nodeRect.top + nodeRect.height / 2 - railRect.top;
        fill!.style.transform = `scaleY(${Math.min(1, Math.max(0, height / railRect.height))})`;
      }
    }

    // Скролл может срабатывать много раз за кадр — считаем максимум раз в кадр
    function schedule() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    }

    function onResize() {
      lastActive = -2; // размеры поменялись — пересчитать заливку заново
      schedule();
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      {/* Слой с линией — той же ширины, что и контент секций,
          поэтому линия стоит ровно у левого края контента, рядом с точками */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className={`${container} relative h-full`}>
          {/* left-* совпадает с px-* контейнера; линия начинается от первой точки */}
          <div
            ref={railRef}
            className="absolute top-20 bottom-20 left-6 w-0.5 -translate-x-1/2 rounded-full bg-border sm:top-28 sm:left-8 lg:left-12"
          >
            <div
              ref={fillRef}
              className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-accent to-accent-2 transition-transform duration-700 ease-out"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
