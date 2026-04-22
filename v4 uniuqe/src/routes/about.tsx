import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Sparkles, ShieldCheck, Heart } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";
import aboutImg from "@/assets/about-salon.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Unique Unisex Salon Vizianagaram" },
      {
        name: "description",
        content:
          "Vizianagaram's premium unisex salon. Over 12 years of craft, hygiene-first practices, and an expert team trusted by 5,000+ clients.",
      },
      { property: "og:title", content: "About | Unique Unisex Salon" },
      {
        property: "og:description",
        content:
          "12+ years of craft, hygiene-first practices, and an expert team in Vizianagaram.",
      },
      { property: "og:image", content: aboutImg },
      { name: "twitter:image", content: aboutImg },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Award,
    title: "Master Craftsmanship",
    body: "A senior team trained in international techniques — precision in every cut, color and treatment.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene First",
    body: "Sanitised tools, single-use disposables and clinical-grade hygiene at every station.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    body: "We use trusted, professional-grade products from globally renowned brands only.",
  },
  {
    icon: Heart,
    title: "Personalised Care",
    body: "Every client is heard. Every service is tailored. No two visits are ever the same.",
  },
];

function AboutPage() {
  return (
    <div className="bg-background pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.42em] text-silver">
              Our Story
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              <span className="text-silver-gradient">
                Trusted by Vizianagaram for 10+ years.
              </span>
            </h1>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-silver-muted">
              <p>
                Unique Unisex Salon is a friendly, modern grooming studio in
                the heart of Vizianagaram. For over 10 years, we have focused
                on three simple things — hygiene, quality products and
                customer satisfaction.
              </p>
              <p>
                From everyday haircuts and skin care to complete bridal looks,
                our trained team gives every client the same care and
                attention — at honest, transparent prices.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-hairline pt-7">
              {[
                ["10+", "Years"],
                ["5000+", "Clients"],
                ["4.9★", "Rated"],
              ].map(([k, v]) => (
                <div key={v}>
                  <p className="font-serif text-2xl text-silver-gradient sm:text-3xl">
                    {k}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div className="relative overflow-hidden rounded-sm border border-hairline shadow-silver">
              <img
                src={aboutImg}
                alt="Unique Unisex Salon interior"
                loading="lazy"
                className="h-full w-full object-cover"
                width={1280}
                height={1280}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-sm border border-hairline bg-card p-5 shadow-silver sm:block">
              <p className="text-[10px] uppercase tracking-[0.3em] text-silver">
                Google Rating
              </p>
              <p className="mt-2 font-serif text-3xl text-silver-gradient">
                4.9 ★
              </p>
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-28">
          <SectionHeading
            eyebrow="What sets us apart"
            title="Built on four principles"
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-hairline bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal
                  key={v.title}
                  delay={i * 80}
                  className="bg-card p-8 transition-colors hover:bg-[var(--section)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-black">
                    <Icon className="h-4 w-4 text-silver" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver-muted">
                    {v.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-20 text-center">
          <Link
            to="/booking"
            className="inline-flex items-center gap-3 rounded-sm bg-silver-gradient px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.02]"
          >
            Book Your Visit
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
