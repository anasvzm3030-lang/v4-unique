import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star, Tag } from "lucide-react";
import heroImg from "@/assets/hero-salon.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Reveal } from "@/components/sections/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SITE, whatsappLink } from "@/lib/site";
import { SERVICE_CATEGORIES } from "@/lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Best Salon in Vizianagaram for Hair, Skin & Grooming | Unique Salon" },
      {
        name: "description",
        content:
          "Affordable premium hair, skin & grooming services in Vizianagaram. Trusted by 5000+ happy clients. Book on WhatsApp today.",
      },
      { property: "og:title", content: "Best Salon in Vizianagaram | Unique Unisex Salon" },
      {
        property: "og:description",
        content:
          "Affordable premium hair, skin & grooming services. Trusted by 5000+ happy clients.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { k: "5000+", v: "Happy Clients" },
  { k: "10+", v: "Years Experience" },
  { k: "4.9★", v: "Google Rating" },
  { k: "20%", v: "Off This Month" },
];

const TESTIMONIALS = [
  {
    name: "Ravi K.",
    role: "Regular Client",
    quote:
      "Very good service and friendly staff. Best haircut in Vizianagaram. Highly recommended.",
  },
  {
    name: "Lakshmi P.",
    role: "Bridal Client",
    quote:
      "Got my bridal makeup done here. The team was patient and the look was exactly what I wanted.",
  },
  {
    name: "Sandeep N.",
    role: "Hair & Beard",
    quote:
      "Clean place, fair prices and good staff. I come every month for haircut and beard trim.",
  },
];

function HomePage() {
  const featured = SERVICE_CATEGORIES.slice(0, 4);

  return (
    <div className="bg-background">
      {/* HERO */}
      <section className="relative min-h-[88svh] overflow-hidden sm:min-h-[100svh]">
        <img
          src={heroImg}
          alt="Best unisex salon in Vizianagaram — modern hair, skin and grooming studio"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#000_85%)]" />

        <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col items-start justify-center px-5 pt-24 pb-12 sm:min-h-[100svh] sm:px-8 sm:pt-28 sm:pb-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-sm">
                <Tag className="h-3 w-3" />
                Flat 20% Off This Month
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white/[0.03] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-silver backdrop-blur-sm">
                <Star className="h-3 w-3 fill-current" />
                4.9 · 500+ Reviews
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 max-w-4xl font-serif text-[36px] leading-[1.05] tracking-tight sm:mt-7 sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="text-silver-gradient">Best Salon in {SITE.city}</span>
              <br />
              <span className="text-foreground">for Hair, Skin & Grooming</span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-silver-muted sm:mt-6 sm:text-lg">
              Affordable premium services trusted by{" "}
              <span className="text-foreground">5000+ happy clients</span>.
              Hygienic studio, trained staff and honest pricing — every visit.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-7 flex w-full flex-wrap items-center gap-3 sm:mt-9 sm:w-auto">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-1 items-center justify-center gap-3 rounded-sm bg-silver-gradient px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-silver-strong transition-transform hover:scale-[1.03] sm:flex-none sm:px-7"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
              </a>
              <Link
                to="/services"
                className="group inline-flex flex-1 items-center justify-center gap-3 rounded-sm border border-white/30 bg-transparent px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-all hover:scale-[1.03] hover:border-white hover:bg-white/[0.04] sm:flex-none sm:px-7"
              >
                View Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={520}>
            <div className="mt-10 grid w-full max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-7 sm:mt-14 sm:grid-cols-4 sm:gap-y-6 sm:pt-8">
              {STATS.map((s) => (
                <div key={s.v}>
                  <p className="font-serif text-xl text-silver-gradient sm:text-3xl">
                    {s.k}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:text-[11px]">
                    {s.v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Craft"
            title="Curated services for every you"
            subtitle="From signature haircuts to bridal rituals — every service designed with precision, hygiene, and an unmistakably premium feel."
          />

          <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-hairline bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((cat, i) => (
              <Reveal
                key={cat.id}
                delay={i * 80}
                className="group relative bg-card p-8 transition-colors hover:bg-[var(--section)]"
              >
                <p className="text-[10px] uppercase tracking-[0.32em] text-silver">
                  0{i + 1}
                </p>
                <h3 className="mt-5 font-serif text-2xl text-foreground">
                  {cat.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-muted">
                  {cat.description}
                </p>
                <Link
                  to="/services"
                  hash={cat.id}
                  className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-foreground"
                >
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-silver-gradient opacity-0 transition-opacity group-hover:opacity-100" />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-silver hover:text-foreground"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="relative bg-[var(--section)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Inside the Studio"
            title="A space designed for excellence"
            subtitle="Step into a world of polished black, brushed silver, and cinematic light."
          />

          <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[gallery1, gallery2, gallery3, gallery5].map((src, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-hairline"
              >
                <img
                  src={src}
                  alt={`Salon work ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-silver hover:text-foreground"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Loved by Vizianagaram"
            title="Words from our clients"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 100}
                className="group relative rounded-sm border border-hairline bg-card p-8 transition-all hover:border-white/20 hover:bg-[var(--section)]"
              >
                <div className="flex gap-0.5 text-foreground">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-silver">
                  "{t.quote}"
                </p>
                <div className="mt-7 border-t border-hairline pt-5">
                  <p className="font-serif text-base text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-y border-hairline bg-[var(--section)] py-24 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-5xl">
              <span className="text-silver-gradient">
                Ready for your next signature look?
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-5 max-w-xl text-sm text-silver-muted sm:text-base">
              Walk in or reserve your slot in seconds. Our team is ready to
              craft something extraordinary for you.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-sm bg-silver-gradient px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.02]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
              </a>
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 rounded-sm border border-white/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground hover:border-white hover:bg-white/[0.04]"
              >
                Book Online
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
