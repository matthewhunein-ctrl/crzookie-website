import Link from "next/link";
import Button from "./Button";
import SectionEyebrow from "./SectionEyebrow";
import { links, christmasDeadlines, cateringDelivery, holidayHours } from "@/lib/site";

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

// Pickup first (direct Toast ordering, no commission), delivery apps as a separate choice.
export function OrderChoice({ cta, tone = "light" }: { cta: string; tone?: "light" | "dark" }) {
  const sub = tone === "dark" ? "text-white/90" : "text-ink-mid";
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
      <div className="flex flex-col items-center gap-2" data-cta={`${cta}_pickup`}>
        <Button href={links.toastOrder} variant="pink" size="lg" external>
          Order Pickup
        </Button>
        <p className={`font-body text-sm ${sub}`}>Order ahead online and pick it up at our Magnolia St shop.</p>
      </div>
      <div className="flex flex-col items-center gap-3" data-cta={`${cta}_delivery`}>
        <p className={`font-body text-sm font-medium ${sub}`}>Want it delivered instead?</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={links.doorDash} variant={tone === "dark" ? "secondary" : "outline"} external>
            Delivery on DoorDash
          </Button>
          <Button href={links.uberEats} variant={tone === "dark" ? "secondary" : "outline"} external>
            Delivery on Uber Eats
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ChristmasDeadlines({ id = "christmas" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 bg-pink/10 py-14">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.25rem)] text-ink">{christmasDeadlines.title}</h2>
        <ul className="mx-auto mt-6 max-w-xl space-y-3 text-left font-body text-sm text-ink">
          {christmasDeadlines.items.map((d) => (
            <li key={d.label} className="rounded-xl bg-white p-4 shadow-card">
              <span className="font-medium">{d.label}:</span> order by {d.date}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-5 max-w-xl font-body text-sm text-ink-mid">{christmasDeadlines.after}</p>
        <div id="holiday-hours" className="mt-10 scroll-mt-24">
          <h3 className="font-display text-2xl text-ink">{holidayHours.title}</h3>
          <HolidayHoursList className="mx-auto mt-4 max-w-md" />
        </div>
      </div>
    </section>
  );
}

export function HolidayHoursList({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div className={className}>
      <ul className={`space-y-1.5 font-body text-sm ${dark ? "text-white/60" : "text-ink-mid"}`}>
        {holidayHours.items.map((h) => (
          <li key={h.date} className="flex justify-between gap-4">
            <span>{h.day}</span>
            <span className={dark ? "text-white/80" : "font-medium text-ink"}>{h.time}</span>
          </li>
        ))}
      </ul>
      <p className={`mt-2 font-body text-xs ${dark ? "text-white/50" : "text-ink-mid"}`}>{holidayHours.note}</p>
    </div>
  );
}

export function DeliveryTiers() {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-center font-body text-ink">{cateringDelivery.headline}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cateringDelivery.tiers.map((t) => (
          <div key={t.label} className="rounded-[var(--radius-card)] bg-white p-5 text-center shadow-card">
            <h3 className="font-display text-lg text-ink">{t.label}</h3>
            <p className="mt-1 font-body text-sm font-medium text-blue-deep">{t.fee}</p>
            <p className="font-body text-xs text-ink-mid">{t.minimum}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PriceCards({ items }: { items: readonly { name: string; price: string; minimum?: string; note?: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((p) => (
        <div key={p.name} className="rounded-[var(--radius-card)] bg-white p-6 text-center shadow-card">
          <h3 className="font-display text-xl text-ink">{p.name}</h3>
          <p className="mt-2 font-display text-xl font-semibold text-blue-deep">{p.price}</p>
          {p.minimum && <p className="mt-1 font-body text-sm text-ink-mid">{p.minimum}</p>}
          {p.note && <p className="mt-1 font-body text-sm text-ink-mid">{p.note}</p>}
        </div>
      ))}
    </div>
  );
}
