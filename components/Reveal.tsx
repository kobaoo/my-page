"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number; // задержка в мс — для эффекта "лесенки" у карточек
  className?: string;
};

// Плавно показывает содержимое, когда оно попадает в экран.
// IntersectionObserver — браузерный API, который сам сообщает о видимости элемента.
// Это дешевле, чем слушать событие scroll и считать позиции вручную.
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Видимость храним в состоянии React, а не через el.classList.add():
  // иначе при ре-рендере React перезапишет className и класс пропадёт.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true); // CSS-переход описан в globals.css (.reveal.is-visible)
          observer.disconnect(); // анимация один раз — дальше следить не нужно
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
