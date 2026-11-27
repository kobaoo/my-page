type StackMarqueeProps = {
  items: string[];
};

// Бегущая строка технологий на всю ширину экрана. Чистый CSS, без JS.
// Список выводится дважды: когда первая копия уезжает влево на 50%,
// вторая стоит ровно на её месте — анимация зацикливается бесшовно.
export default function StackMarquee({ items }: StackMarqueeProps) {
  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-6 px-3 font-mono text-sm whitespace-nowrap text-muted sm:text-base"
              >
                {item}
                <span className="size-1.5 rotate-45 bg-accent/60" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
