export type ServiceItem = {
  name: string;
  price: string;
  note?: string;
  tag?: "Popular" | "Recommended";
};
export type ServiceCategory = {
  id: string;
  label: string;
  description: string;
  items: ServiceItem[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair",
    label: "Hair",
    description: "Cuts, color and care for every hair type.",
    items: [
      { name: "Haircut (Women)", price: "₹ 599", note: "Includes wash & blow-dry", tag: "Popular" },
      { name: "Haircut (Men)", price: "₹ 299", note: "Includes wash & styling", tag: "Popular" },
      { name: "Hair Wash & Blow-Dry", price: "₹ 449", note: "Salon-grade products" },
      { name: "Global Hair Color", price: "₹ 2,499", note: "Ammonia-free options available", tag: "Recommended" },
      { name: "Highlights / Balayage", price: "₹ 4,499", note: "Custom shade consultation included" },
      { name: "Keratin Smoothening", price: "₹ 5,499", note: "Frizz-free for up to 4 months" },
      { name: "Hair Spa", price: "₹ 999", note: "Deep conditioning therapy" },
      { name: "Hair Fall Treatment", price: "₹ 1,799", note: "Scalp + root strengthening" },
    ],
  },
  {
    id: "skin",
    label: "Skin",
    description: "Facials and skin care that suit Indian skin.",
    items: [
      { name: "Clean-Up", price: "₹ 599", note: "Quick refresh in 30 mins" },
      { name: "Glow Facial", price: "₹ 899", note: "Brightens dull skin", tag: "Popular" },
      { name: "Hydra Facial", price: "₹ 1,799", note: "Deep hydration & glow", tag: "Recommended" },
      { name: "Korean Glass Facial", price: "₹ 2,999", note: "Smooth, dewy finish" },
      { name: "Anti-Tan Treatment", price: "₹ 1,199", note: "Removes sun-tan effectively" },
      { name: "Anti-Ageing Therapy", price: "₹ 2,799", note: "Reduces fine lines" },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    description: "Manicure, pedicure and gel polish.",
    items: [
      { name: "Classic Manicure", price: "₹ 499", note: "Cleaning, shaping & polish", tag: "Popular" },
      { name: "Spa Pedicure", price: "₹ 699", note: "Soak, scrub & massage" },
      { name: "Gel Polish", price: "₹ 899", note: "Long-lasting up to 3 weeks", tag: "Recommended" },
      { name: "Nail Extensions", price: "₹ 1,799", note: "Acrylic / gel extensions" },
      { name: "Nail Art (per nail)", price: "₹ 79", note: "Custom designs" },
    ],
  },
  {
    id: "bridal",
    label: "Bridal",
    description: "Complete bridal looks for your special day.",
    items: [
      { name: "Engagement Makeup", price: "₹ 5,499", note: "HD makeup + hair styling" },
      { name: "Bridal HD Makeup", price: "₹ 11,999", note: "Full bridal look", tag: "Popular" },
      { name: "Airbrush Bridal", price: "₹ 17,999", note: "Premium airbrush finish", tag: "Recommended" },
      { name: "Pre-Bridal Package", price: "₹ 7,499", note: "Skin + hair prep over 3 sessions" },
      { name: "Saree / Hair Draping", price: "₹ 1,499", note: "Per look" },
    ],
  },
  {
    id: "body",
    label: "Body",
    description: "Waxing and relaxing body therapies.",
    items: [
      { name: "Full Arms Waxing", price: "₹ 349", note: "Honey or chocolate wax" },
      { name: "Full Legs Waxing", price: "₹ 549", note: "Smooth, long-lasting finish", tag: "Popular" },
      { name: "Full Body Waxing", price: "₹ 1,799", note: "Arms + legs + underarms" },
      { name: "Body Polishing", price: "₹ 2,499", note: "Even skin tone & glow", tag: "Recommended" },
      { name: "Aromatherapy Massage", price: "₹ 1,799", note: "60-min relaxing massage" },
    ],
  },
  {
    id: "men",
    label: "Men",
    description: "Grooming services for men.",
    items: [
      { name: "Haircut", price: "₹ 299", note: "Wash + styling included", tag: "Popular" },
      { name: "Beard Styling & Shave", price: "₹ 249", note: "Sharp shape & trim" },
      { name: "Hair Color (Men)", price: "₹ 799", note: "Covers greys evenly" },
      { name: "Men's Facial", price: "₹ 799", note: "Tan removal + glow", tag: "Recommended" },
      { name: "Head Massage", price: "₹ 349", note: "30-min relaxation" },
      { name: "Pedicure (Men)", price: "₹ 599", note: "Foot care & cleanup" },
    ],
  },
];
