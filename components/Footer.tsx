import { container } from "@/lib/layout";

type FooterProps = {
  name: string;
};

export default function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-border py-8 font-mono text-sm text-muted">
      <div className={`${container} flex flex-col justify-between gap-2 sm:flex-row`}>
        <span>© 2026 {name}</span>
        <span>
          Сделано на Next.js <span className="text-accent">♥</span> Астана
        </span>
      </div>
    </footer>
  );
}
