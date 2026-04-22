import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book an Appointment | Unique Unisex Salon Vizianagaram" },
      {
        name: "description",
        content:
          "Reserve your slot at Vizianagaram's top-rated unisex salon. Quick WhatsApp booking — premium hair, skin and grooming services.",
      },
      { property: "og:title", content: "Book an Appointment | Unique Salon" },
      {
        property: "og:description",
        content:
          "Reserve your slot at Vizianagaram's top-rated unisex salon. Quick WhatsApp booking.",
      },
    ],
  }),
  component: BookingPage,
});

const TIMES = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM",
];

function BookingPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_CATEGORIES[0].label);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hi! I'd like to book an appointment.`,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Preferred Date: ${date || "Flexible"}`,
      `Preferred Time: ${time}`,
      notes ? `Notes: ${notes}` : ``,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-background pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Reservations"
          title="Book your appointment"
          subtitle="Tell us a few details and our team will confirm your slot on WhatsApp within minutes."
        />

        <Reveal className="mt-14 overflow-hidden rounded-sm border border-hairline bg-card">
          <form
            onSubmit={handleSubmit}
            className="grid gap-px bg-white/[0.04] sm:grid-cols-2"
          >
            <Field label="Full Name" required>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="input"
              />
            </Field>
            <Field label="Phone Number" required>
              <input
                required
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="input"
              />
            </Field>
            <Field label="Service">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="input"
              >
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.label}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Date">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Preferred Time">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="input"
              >
                {TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Notes (optional)">
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything we should know?"
                className="input"
              />
            </Field>

            <div className="bg-card p-6 sm:col-span-2 sm:p-8">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-sm bg-silver-gradient px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black transition-transform hover:scale-[1.01] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Confirm via WhatsApp
              </button>
              <ul className="mt-6 grid gap-2 text-xs text-silver-muted sm:grid-cols-3">
                {[
                  "Instant confirmation",
                  "No advance payment",
                  "Free re-scheduling",
                ].map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-silver" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </form>
        </Reveal>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: var(--card);
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          color: var(--foreground);
          padding: 1.25rem 1.5rem;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input::placeholder { color: rgba(255,255,255,0.35); }
        .input:focus { border-color: rgba(255,255,255,0.4); }
        .input option { background: #0B0B0B; color: #fff; }
        select.input { appearance: none; background-image: linear-gradient(45deg, transparent 50%, #BFBFBF 50%), linear-gradient(135deg, #BFBFBF 50%, transparent 50%); background-position: calc(100% - 18px) center, calc(100% - 12px) center; background-size: 6px 6px, 6px 6px; background-repeat: no-repeat; padding-right: 2.5rem; }
        input[type="date"].input { color-scheme: dark; }
      `}</style>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block bg-card">
      <span className="block px-6 pt-5 text-[10px] uppercase tracking-[0.28em] text-silver">
        {label}
        {required && <span className="ml-1 text-foreground">*</span>}
      </span>
      {children}
    </label>
  );
}
