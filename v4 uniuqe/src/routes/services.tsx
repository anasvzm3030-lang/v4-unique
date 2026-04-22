import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import heroImg from "@/assets/hero-salon.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Salon Services & Price List | Unique Unisex Salon Vizianagaram" },
      {
        name: "description",
        content:
          "Full price list — Hair, Skin, Nails, Bridal, Body & Men's grooming services in Vizianagaram. Honest, transparent pricing.",
      },
      { property: "og:title", content: "Salon Services & Price Menu | Unique Salon" },
      {
        property: "og:description",
        content:
          "Hair, Skin, Nails, Bridal, Body & Men's grooming with honest pricing.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [active, setActive] = useState(SERVICE_CATEGORIES[0].id);
  const current =
    SERVICE_CATEGORIES.find((c) => c.id === active) ?? SERVICE_CATEGORIES[0];

  return (
    <div className="bg-background pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Service Menu"
          title="Services & Pricing"
          subtitle="Honest, transparent prices for every service. No hidden charges."
        />

        {/* Tabs */}
        <div className="mt-14 overflow-x-auto">
          <div className="mx-auto flex min-w-max items-center justify-center gap-1 border-b border-hairline">
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = cat.id === active;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  className={`relative px-5 py-4 text-[12px] uppercase tracking-[0.26em] transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-silver"
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span className="pointer-events-none absolute inset-x-2 -bottom-px h-px bg-silver-gradient" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category */}
        <div key={current.id} className="mt-14 grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="animate-[tab-fade_0.4s_ease-out_both]">
            <p className="text-[10px] uppercase tracking-[0.32em] text-silver">
              Category
            </p>
            <h3 className="mt-4 font-serif text-3xl text-silver-gradient sm:text-4xl">
              {current.label}
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-muted">
              {current.description}
            </p>
            <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-muted-foreground">
              {current.items.length} Services
            </p>
            <a
              href={whatsappLink(`Hi, I'd like to book a ${current.label} service.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-silver-gradient px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.02]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book {current.label}
            </a>
          </div>

          <ul
            key={`list-${current.id}`}
            className="animate-[tab-fade_0.45s_ease-out_both] divide-y divide-white/[0.06] border-y border-hairline"
          >
            {current.items.map((item, i) => (
              <li
                key={item.name}
                className="group flex flex-col gap-3 px-2 py-5 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-4"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="text-base text-foreground sm:text-lg">
                      {item.name}
                    </p>
                    {item.tag && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                          item.tag === "Popular"
                            ? "bg-white text-black"
                            : "border border-white/30 text-foreground"
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  {item.note && (
                    <p className="mt-1.5 text-xs text-silver-muted sm:text-[13px]">
                      {item.note}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="font-serif text-lg text-silver transition-all group-hover:text-foreground group-hover:[text-shadow:0_0_18px_rgba(255,255,255,0.35)] sm:text-xl">
                    {item.price}
                  </span>
                  <a
                    href={whatsappLink(`Hi, I'd like to book: ${item.name} (${item.price}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${item.name} on WhatsApp`}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-silver transition-all hover:border-white/40 hover:bg-white/[0.08] hover:text-foreground"
                  >
                    <WhatsAppIcon className="h-3 w-3" />
                    Book
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-24 rounded-sm border border-hairline bg-card p-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.32em] text-silver">
            Custom Packages
          </p>
          <h3 className="mt-3 font-serif text-2xl text-silver-gradient sm:text-3xl">
            Looking for a tailored experience?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-silver-muted">
            Bridal, party-ready or monthly grooming — let us craft a package
            that matches your lifestyle and budget.
          </p>
          <a
            href={whatsappLink("Hi, I'd like a custom salon package.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-foreground hover:text-silver"
          >
            Talk to a Stylist
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </div>
  );
}
