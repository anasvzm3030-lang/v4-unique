import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import about from "@/assets/about-salon.jpg";
import hero from "@/assets/hero-salon.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Unique Unisex Salon Vizianagaram" },
      {
        name: "description",
        content:
          "A glimpse inside Unique Unisex Salon — premium hair, skin and bridal work from Vizianagaram's top-rated studio.",
      },
      { property: "og:title", content: "Gallery | Unique Unisex Salon" },
      {
        property: "og:description",
        content: "Premium hair, skin and bridal work from Vizianagaram's top-rated salon.",
      },
      { property: "og:image", content: g5 },
      { name: "twitter:image", content: g5 },
    ],
  }),
  component: GalleryPage,
});

const ITEMS: { src: string; alt: string; tag: string; tall?: boolean }[] = [
  { src: g1, alt: "Men's precision haircut", tag: "Hair", tall: true },
  { src: g2, alt: "Women's hair styling", tag: "Hair" },
  { src: g3, alt: "Premium skin treatment", tag: "Skin" },
  { src: g5, alt: "Bridal makeup look", tag: "Bridal", tall: true },
  { src: g6, alt: "Beard grooming", tag: "Men" },
  { src: g4, alt: "Nail care products", tag: "Nails" },
  { src: about, alt: "Studio interior", tag: "Studio", tall: true },
  { src: hero, alt: "Luxury salon space", tag: "Studio" },
];

function GalleryPage() {
  return (
    <div className="bg-background pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Inside our craft"
          subtitle="Real work, real results — captured in monochrome to let the artistry speak."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <Reveal
              key={i}
              delay={(i % 4) * 80}
              className={`group relative overflow-hidden rounded-sm border border-hairline ${
                item.tall ? "row-span-2 aspect-[3/5]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-xs uppercase tracking-[0.24em]">
                <span className="text-foreground">{item.alt}</span>
                <span className="text-silver">{item.tag}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
