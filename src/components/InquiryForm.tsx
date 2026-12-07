"use client";

import { useState } from "react";
import { formspreeEndpoint, business } from "@/lib/site";
import { trackEvent, EVENTS, INQUIRY_EVENTS } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export type FormType = "catering" | "corporate_gifting" | "gift_boxes" | "wholesale" | "partner";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  full?: boolean;
};

const fieldBase =
  "w-full rounded-xl border border-line bg-white px-4 py-3 font-body text-sm text-ink placeholder:text-ink-mid/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30";
const labelBase = "mb-1.5 block font-body text-sm font-medium text-blue-deep";

const contactFields: Field[] = [
  { name: "name", label: "Name", required: true, placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "(714) 000-0000" },
];

const FIELDS: Record<FormType, Field[]> = {
  catering: [
    ...contactFields,
    { name: "event_date", label: "Event Date", type: "date" },
    {
      name: "event_type",
      label: "Event Type",
      type: "select",
      options: ["Birthday", "Corporate", "School or team", "Wedding", "Other"],
    },
    { name: "guest_count", label: "Guest Count", type: "number", placeholder: "50" },
    { name: "event_city", label: "Event City", placeholder: "Huntington Beach" },
    {
      name: "format",
      label: "What are you thinking?",
      type: "select",
      options: ["Cookie & Scoop Bar", "Mini Cookie & Scoop Bar", "Bulk cookies (drop-off)", "Bulk ice cream tubs", "Not sure yet"],
    },
  ],
  corporate_gifting: [
    ...contactFields,
    { name: "company", label: "Company", required: true, placeholder: "Company name" },
    {
      name: "occasion",
      label: "Occasion",
      type: "select",
      options: ["Client gifts", "Employee appreciation", "Office treats or meeting", "Holiday gifting", "Other"],
    },
    { name: "box_count", label: "About how many boxes?", type: "number", placeholder: "10" },
    { name: "needed_by", label: "Needed By", type: "date" },
    {
      name: "recurring",
      label: "One time or recurring?",
      type: "select",
      options: ["One time", "Recurring", "Not sure yet"],
    },
  ],
  gift_boxes: [
    ...contactFields,
    { name: "box_count", label: "How many boxes?", type: "number", placeholder: "10" },
    {
      name: "box_size",
      label: "Box Size",
      type: "select",
      options: ["6 pack", "12 pack", "A mix", "Not sure yet"],
    },
    { name: "needed_by", label: "Needed By", type: "date" },
  ],
  partner: [
    ...contactFields,
    { name: "company", label: "Company", required: true, placeholder: "Company name" },
    {
      name: "frequency",
      label: "How often?",
      type: "select",
      options: ["Weekly", "Every two weeks", "Monthly", "Not sure yet"],
    },
    { name: "approx_quantity", label: "About how many boxes or dozens each time?", placeholder: "4 boxes" },
    { name: "business_city", label: "City", placeholder: "Huntington Beach" },
  ],
  wholesale: [
    ...contactFields,
    { name: "business_name", label: "Business Name", required: true, placeholder: "Business name" },
    {
      name: "business_type",
      label: "Business Type",
      type: "select",
      options: ["Cafe or coffee shop", "Restaurant", "Office", "Hotel or hospitality", "Market or retail", "Other"],
    },
    { name: "business_city", label: "City", placeholder: "Huntington Beach" },
    { name: "weekly_volume", label: "Cookies per week (estimate)", type: "number", placeholder: "48" },
  ],
};

const SUBJECT: Record<FormType, string> = {
  catering: "Website inquiry: Catering",
  corporate_gifting: "Website inquiry: Corporate gifting",
  gift_boxes: "Website inquiry: Gift box order",
  wholesale: "Website inquiry: Wholesale or recurring",
  partner: "Website inquiry: Recurring business orders (partner)",
};

export default function InquiryForm({
  formType,
  notesPlaceholder = "Tell us what you have in mind…",
  submitLabel = "Send Inquiry",
}: {
  formType: FormType;
  notesPlaceholder?: string;
  submitLabel?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const fields = FIELDS[formType];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        const params = { form_type: formType, page_path: window.location.pathname };
        trackEvent(INQUIRY_EVENTS[formType], params);
        trackEvent(EVENTS.lead, params);
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[var(--radius-card)] bg-white p-10 text-center shadow-pop" role="status">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue/10">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#3f73ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-display text-2xl text-ink">Thanks, we got it!</h3>
        <p className="mx-auto mt-2 max-w-sm font-body text-sm text-ink-mid">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  const id = (n: string) => `${formType}-${n}`;

  return (
    <form onSubmit={handleSubmit} className="rounded-[var(--radius-card)] bg-white p-7 text-left shadow-pop sm:p-9">
      <input type="hidden" name="form_type" value={formType} />
      <input type="hidden" name="_subject" value={SUBJECT[formType]} />
      {/* Honeypot: real people never see or fill this. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("gotcha")}>Leave this empty</label>
        <input id={id("gotcha")} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
            <label className={labelBase} htmlFor={id(f.name)}>
              {f.label}
              {f.required ? " *" : ""}
            </label>
            {f.type === "select" ? (
              <select id={id(f.name)} name={f.name} className={fieldBase} defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={id(f.name)}
                name={f.name}
                type={f.type || "text"}
                required={f.required}
                min={f.type === "number" ? 1 : undefined}
                className={fieldBase}
                placeholder={f.placeholder}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-5">
        <label className={labelBase} htmlFor={id("notes")}>
          Additional Notes
        </label>
        <textarea id={id("notes")} name="notes" rows={4} className={fieldBase} placeholder={notesPlaceholder} />
      </div>

      {status === "error" && (
        <p className="mt-4 font-body text-sm text-pink-deep" role="alert">
          Something went wrong. Please try again, email {business.email} or call {business.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-pink-deep px-8 py-4 font-body font-medium text-white shadow-card transition-all duration-300 hover:bg-pink-deeper hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
