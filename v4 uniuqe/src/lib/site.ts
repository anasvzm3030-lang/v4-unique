export const SITE = {
  name: "Unique Unisex Salon",
  short: "Unique Salon",
  city: "Vizianagaram",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210", // E.164 without +
  whatsappMessage: "Hi! I'd like to book an appointment at Unique Unisex Salon.",
  address: "MG Road, Vizianagaram, Andhra Pradesh 535002",
  hours: "Mon – Sun · 10:00 AM – 9:00 PM",
  email: "hello@uniquesalon.in",
  instagram: "https://instagram.com",
  mapsEmbed:
    "https://www.google.com/maps?q=Vizianagaram&output=embed",
};

export const whatsappLink = (msg?: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    msg ?? SITE.whatsappMessage
  )}`;
