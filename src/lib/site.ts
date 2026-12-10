// Business details used across the site. Change them here only.
export const SITE = {
  name: "Shree Yatraa",
  legalName: "Bhawani Travels",
  tagline: "Experience the best of Uttarakhand",
  url: "https://shreeyatraa.com",
  phone: "+91 80060 20208",
  phoneHref: "tel:+918006020208",
  whatsapp: "918006020208",
  email: "bhawanitravels08@gmail.com",
  address: "Gali No. 5, opp. Umiya Dham Ashram, Haripur Kalan, Motichur Range, Haridwar, Uttarakhand 249401",
  instagram: "https://instagram.com/bhawanitravels_",
  hours: "24/7 support",
  years: "11+",
};

export function whatsappLink(text = "Hi, I'd like to plan a trip with Shree Yatraa.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const FLEET = [
  { name: "Swift Dzire", seats: "4 seats", use: "Couples and small families" },
  { name: "Ertiga", seats: "6 seats", use: "Families" },
  { name: "Bolero", seats: "7 seats", use: "Hill roads and Chardham routes" },
  { name: "Innova", seats: "7 seats", use: "Comfort for long drives" },
  { name: "Tempo Traveller", seats: "13, 17, 20 or 26 seats", use: "Groups, school and corporate trips" },
];

export const VEHICLE_OPTIONS = ["Swift Dzire", "Ertiga", "Bolero", "Innova", "Tempo Traveller (13 seats)", "Tempo Traveller (17 seats)", "Tempo Traveller (20 seats)", "Tempo Traveller (26 seats)"];
export const HOTEL_OPTIONS = ["Budget", "Standard (3-star)", "Premium (4-star)", "No hotel needed"];
