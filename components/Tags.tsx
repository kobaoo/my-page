// Маленькие "чипсы" технологий — используются в опыте и проектах
type TagsProps = {
  items: string[];
};

export default function Tags({ items }: TagsProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
