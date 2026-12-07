import Link from "next/link";
import Button from "./Button";
import SectionEyebrow from "./SectionEyebrow";
import { links } from "@/lib/site";

// Shared building blocks for the landing pages (same design language as the rest of the site).

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-white px-6 pb-16 pt-36 text-center">
      <div className="mx-auto max-w-3xl">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.02] text-ink">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl font-body leading-relaxed text-ink-mid">{intro}</p>
        {children && <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <div key={c.title} className="rounded-[var(--radius-card)] bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-ink">{c.title}</h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-ink-mid">{c.body}</p>
        </div>
      ))}
    </div>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  tone = "offwhite",
  id,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  tone?: "offwhite" | "white";
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 ${tone === "white" ? "bg-white" : "bg-offwhite"}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] text-ink">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function FormSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-blue-deep py-20 text-white">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)]">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-body leading-relaxed text-white">{intro}</p>
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

const relatedPages = [
  { href: "/gift-boxes", label: "Cookie gift boxes" },
  { href: "/catering", label: "Catering" },
  { href: "/corporate-gifts", label: "Corporate & office gifts" },
  { href: "/wholesale", label: "Wholesale & recurring orders" },
  { href: "/menu", label: "Full menu" },
  { href: "/faq", label: "FAQ" },
];

// Plain internal-link row (no CTA). Used on pages that already have their own order buttons.
export function MoreFromCrzookie({ exclude }: { exclude?: string }) {
  return (
    <nav
      aria-label="More from Crzookie"
      className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-2 px-6 py-10 font-body text-sm"
    >
      {relatedPages
        .filter((l) => l.href !== exclude)
        .map((l) => (
          <Link key={l.href} href={l.href} className="font-medium text-blue-deep hover:text-blue-deeper">
            {l.label}
          </Link>
        ))}
    </nav>
  );
}

export function RelatedLinks({ exclude }: { exclude: string }) {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <p className="font-body text-sm text-ink-mid">Just want a cookie today? Order ahead and skip the wait.</p>
        <Button href={links.toastOrder} variant="pink" size="lg" external cta="related">
          Order Pickup
        </Button>
        <nav aria-label="More from Crzookie" className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-sm">
          {relatedPages
            .filter((l) => l.href !== exclude)
            .map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-blue-deep hover:text-blue-deeper">
                {l.label}
              </Link>
            ))}
        </nav>
      </div>
    </section>
  );
}
