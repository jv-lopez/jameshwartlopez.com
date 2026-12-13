import { cn } from "@/lib/utils";

type SectionProps = {
  title?: string;
  className?: string;
  children: React.ReactNode;
};

/** A titled block of long-form copy, sized for comfortable reading. */
export function Section({ title, className, children }: SectionProps) {
  return (
    <section
      className={cn(
        "mx-auto w-full max-w-[720px] space-y-4 px-4 py-6 text-lg font-light leading-relaxed",
        className
      )}
    >
      {title && (
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

/** A plain bullet list for copy sections. */
export function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

type HeroProps = {
  title: string;
  lead: React.ReactNode;
  children?: React.ReactNode;
  /** Use "h2" for a closing call to action so the page keeps one h1. */
  as?: "h1" | "h2";
};

/** Page opening: headline, one-paragraph lead, optional actions. */
export function Hero({ title, lead, children, as: Heading = "h1" }: HeroProps) {
  return (
    <section className="mx-auto flex max-w-[980px] flex-col items-center gap-4 px-4 py-10 text-center md:py-16">
      <Heading className="text-balance text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:leading-[1.1]">
        {title}
      </Heading>
      <div className="max-w-[720px] text-lg font-light">{lead}</div>
      {children}
    </section>
  );
}

/** Inline text link styled for body copy. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className="font-medium text-primary underline-offset-4 hover:underline">
      {children}
    </a>
  );
}
