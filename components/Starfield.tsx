"use client";
// "use client" — компонент выполняется в браузере: ему нужен <canvas> и requestAnimationFrame.

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.2–1: "дальние" звёзды двигаются медленнее — эффект глубины (параллакс)
  phase: number; // сдвиг мерцания, чтобы звёзды мигали не синхронно
};

// Звёздное небо на фоне. Один <canvas> вместо сотен DOM-элементов —
// браузеру так намного легче, сайт не лагает.
// При прокрутке звёзды ускоряются и вытягиваются в линии — "варп-прыжок".
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // чёткость на Retina, но не больше 2x
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let warp = 0; // текущая "скорость варпа" от прокрутки
    let lastScroll = window.scrollY;

    // Цвет звёзд берём из CSS-переменных темы (globals.css: --star, --star-alpha)
    let starColor = "255, 255, 255";
    let starAlpha = 1;
    let starMin = 0.25;
    let starScale = 1;
    function readTheme() {
      const styles = getComputedStyle(root);
      starColor = styles.getPropertyValue("--star").trim() || "255, 255, 255";
      starAlpha = parseFloat(styles.getPropertyValue("--star-alpha")) || 1;
      starMin = parseFloat(styles.getPropertyValue("--star-min")) || 0.25;
      starScale = parseFloat(styles.getPropertyValue("--star-scale")) || 1;
      if (reduceMotion) draw(0);
    }

    function createStars() {
      // Количество звёзд зависит от площади экрана, но не больше 220
      const count = Math.min(Math.floor((width * height) / 7000), 220);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() < 0.9 ? 1.5 : 2.5, // квадратные "пиксельные" звёзды
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function resize() {
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // На телефоне высота меняется при скролле (прячется адресная строка) —
      // пересоздаём звёзды только при смене ширины, иначе будет мерцание.
      if (widthChanged) createStars();
      if (reduceMotion) draw(0);
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = `rgb(${starColor})`;

      for (const star of stars) {
        // Мерцание: прозрачность плавно меняется по синусоиде
        // starMin — нижняя граница яркости (в светлой теме выше, чтобы звёзды не терялись)
        const twinkle = starMin + (1 - starMin) * Math.abs(Math.sin(time * 0.0008 + star.phase));
        ctx!.globalAlpha = twinkle * starAlpha;

        // Чем сильнее варп и ближе звезда — тем длиннее "хвост"
        const trail = Math.abs(warp) * star.depth * 2.5;
        const y = warp > 0 ? star.y : star.y - trail; // хвост тянется против движения
        const size = star.size * starScale; // в светлой теме звёзды крупнее (--star-scale)
        ctx!.fillRect(star.x, y, size, size + trail);

        if (!reduceMotion) {
          // Обычный медленный дрейф вверх + ускорение от прокрутки
          star.y -= (0.06 + warp) * star.depth;
          // Звезда ушла за край — появляется с другой стороны
          if (star.y < -trail) star.y += height + trail;
          if (star.y > height) star.y -= height;
        }
      }

      // Варп плавно затухает, когда прокрутка остановилась
      warp *= 0.9;
    }

    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    function onScroll() {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      // Ограничиваем, чтобы при прыжке по якорю звёзды не "улетели"
      warp = Math.max(-25, Math.min(25, warp + delta * 0.08));
    }

    // Когда вкладка скрыта — останавливаем анимацию, чтобы не тратить батарею
    function onVisibility() {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(loop);
    }

    // Следим за сменой темы: ThemeToggle меняет атрибут data-theme у <html>
    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    readTheme();
    if (!reduceMotion) {
      frame = requestAnimationFrame(loop);
      // passive: true — обещаем браузеру не вызывать preventDefault, скролл остаётся плавным
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    // Функция очистки: React вызовет её, когда компонент исчезнет со страницы
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
