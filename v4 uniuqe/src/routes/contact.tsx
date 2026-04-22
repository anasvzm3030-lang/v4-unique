import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location | Unique Unisex Salon Vizianagaram" },
      {
        name: "description",
        content:
          "Visit Unique Unisex Salon in Vizianagaram. Address, phone, hours and directions to the city's premium grooming studio.",
      },
      { property: "og:title", content: "Contact & Location | Unique Salon" },
      {
        property: "og:description",
        content: "Address, phone, hours and directions to our Vizianagaram studio.",
      },
    ],
  }),
  component: ContactPage,
});

const FAQS = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome, but for weekends and bridal services we recommend booking 1–2 days in advance on WhatsApp to avoid waiting.",
  },
  {
    q: "What are your timings?",
    a: "We are open Monday to Sunday, 10:00 AM to 9:00 PM. Last appointment is taken at 8:00 PM.",
  },
  {
    q: "Do you accept UPI and cards?",
    a: "Yes. We accept cash, all UPI apps (PhonePe, Google Pay, Paytm) and credit/debit cards.",
  },
  {
    q: "Do you offer bridal services?",
    a: "Yes. We offer engagement makeup, bridal HD and airbrush makeup, pre-bridal packages and on-location bridal services. Share your date on WhatsApp for a custom quote.",
  },
  {
    q: "Is the salon unisex?",
    a: "Yes. We have dedicated services and stations for men, women and bridal clients — all under one roof.",
  },
];

function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-background pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find your way to Unique"
          subtitle="In the heart of Vizianagaram. Open 7 days a week."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            {[
              { icon: MapPin, label: "Address", value: SITE.address },
              { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone}` },
              { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: Clock, label: "Hours", value: SITE.hours },
            ].map((c) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-black">
                    <Icon className="h-4 w-4 text-silver" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-silver">
                      {c.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {c.value}
                    </p>
                  </div>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-start gap-4 rounded-sm border border-hairline bg-card p-5 transition-colors hover:bg-[var(--section)]"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={c.label}
                  className="flex items-start gap-4 rounded-sm border border-hairline bg-card p-5"
                >
                  {inner}
                </div>
              );
            })}

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-sm bg-silver-gradient px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.01]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={150} className="overflow-hidden rounded-sm border border-hairline">
            <iframe
              title="Unique Unisex Salon — Vizianagaram"
              src={SITE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full grayscale"
              style={{ border: 0 }}
            />
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mt-28">
          <SectionHeading eyebrow="FAQ" title="Good to know" />
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/5 border-y border-hairline">
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-2 py-6 text-left transition-colors hover:bg-white/[0.025] sm:px-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg text-foreground sm:text-xl">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-silver transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid overflow-hidden px-2 transition-[grid-template-rows] duration-300 ease-out sm:px-4"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-6 text-sm leading-relaxed text-silver-muted">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
