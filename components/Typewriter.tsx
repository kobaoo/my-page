"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
};

// Эффект печатной машинки: печатает фразу, ждёт, стирает, печатает следующую.
export default function Typewriter({ words }: TypewriterProps) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIndex = 0;
    let charCount = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      if (deleting) {
        charCount--;
        if (charCount === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length; // по кругу
        }
      } else {
        charCount++;
      }

      const word = words[wordIndex];
      setText(word.slice(0, charCount));

      let delay = deleting ? 35 : 75; // стираем быстрее, чем печатаем
      if (!deleting && charCount === word.length) {
        deleting = true;
        delay = 2200; // пауза на готовой фразе
      }
      timer = setTimeout(tick, delay);
    }

    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      {/* Скринридеру не нужно слушать анимацию — даём ему все фразы сразу */}
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="blink text-accent-2">▍</span>
      </span>
    </>
  );
}
