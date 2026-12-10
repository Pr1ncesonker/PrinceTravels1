export type Destination = {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string | null;
  description: string | null;
  image_url: string | null;
  featured: boolean;
};

export type ItineraryDay = { day: number; title: string; details: string };

export type Tour = {
  id: string;
  slug: string;
  title: string;
  destination_id: string | null;
  category: string;
  summary: string | null;
  description: string | null;
  duration_days: number;
  price: number;
  old_price: number | null;
  group_size: number | null;
  difficulty: string | null;
  rating: number | null;
  reviews_count: number | null;
  image_url: string | null;
  gallery: string[];
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  featured: boolean;
  published: boolean;
  destination?: Pick<Destination, "name" | "slug" | "country" | "region"> | null;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string | null;
  quote: string;
  rating: number;
  avatar_url: string | null;
  approved: boolean;
  tour_id: string | null;
  user_id: string | null;
  created_at: string;
  tour?: Pick<Tour, "title" | "slug"> | null;
};

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type Booking = {
  id: string;
  reference: string;
  kind: "tour" | "taxi";
  tour_id: string | null;
  user_id: string | null;
  name: string;
  email: string;
  phone: string;
  travel_date: string;
  return_date: string | null;
  adults: number;
  children: number;
  vehicle: string | null;
  pickup: string | null;
  drop_point: string | null;
  hotel_category: string | null;
  message: string | null;
  status: BookingStatus;
  quoted_amount: number | null;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
  tour?: Pick<Tour, "title" | "slug"> | null;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  cover_url: string | null;
  author: string | null;
  published_at: string;
};

export type Enquiry = {
  id: string;
  tour_id: string | null;
  user_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  travel_date: string | null;
  travellers: number | null;
  message: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
  tour?: Pick<Tour, "title" | "slug"> | null;
};

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  role: "customer" | "admin";
};

export const CATEGORIES = [
  { value: "pilgrimage", label: "Pilgrimage" },
  { value: "hill-station", label: "Hill station" },
  { value: "trek", label: "Trek" },
  { value: "day-trip", label: "Day trip" },
  { value: "road-trip", label: "Road trip" },
] as const;
