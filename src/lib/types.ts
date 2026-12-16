export type Category = "home" | "car";

export type BookingStatus =
  | "requested"
  | "approved"
  | "paid"
  | "completed"
  | "rejected"
  | "cancelled";

export type Role = "guest" | "renter" | "admin";

export type Listing = {
  id: string;
  slug: string;
  category: Category;
  title: string;
  city: City;
  district: string;
  pricePerDay: number;
  deposit: number;
  rating: number;
  reviews: number;
  /** Seeds the generated cover art so a listing always looks the same. */
  seed: number;
  summary: string;
  specs: { label: string; value: string }[];
  amenities: string[];
  owner: { name: string; since: string; responds: string };
  instantBook: boolean;
};

export type City =
  | "Toshkent"
  | "Samarqand"
  | "Buxoro"
  | "Qarshi"
  | "Namangan"
  | "Nukus";

export type Booking = {
  id: string;
  listingId: string;
  from: string;
  to: string;
  days: number;
  total: number;
  status: BookingStatus;
  guestName: string;
  phone: string;
  createdAt: string;
};
