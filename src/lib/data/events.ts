import { Event } from "../../types/events";

export const events: Event[] = [
  {
    id: "valorant-classic-1",
    title: "VALORANT Classic Tournament",
    day: "Friday",
    date: "23/03/26",
    isoDate: "2026-03-23",
    price: "INR 999",
    venue: "Open Air Theatre NITC",
    posterImage: "/images/events/valorant-classic.png",
    type: "Esports",
    location: "NITC Campus",
    month: "March",
    year: 2026,
  },
  {
    id: "valorant-classic-2",
    title: "VALORANT Classic Tournament",
    day: "Friday",
    date: "23/03/26",
    isoDate: "2026-03-23",
    price: "INR 999",
    venue: "Open Air Theatre NITC",
    posterImage: "/images/events/valorant-classic.png",
    type: "Esports",
    location: "NITC Campus",
    month: "March",
    year: 2026,
  },
  {
    id: "valorant-classic-3",
    title: "VALORANT Classic Tournament",
    day: "Friday",
    date: "23/03/26",
    isoDate: "2026-03-23",
    price: "INR 999",
    venue: "Open Air Theatre NITC",
    posterImage: "/images/events/valorant-classic.png",
    type: "Esports",
    location: "NITC Campus",
    month: "March",
    year: 2026,
  },
];

// Helper: all unique values for filter dropdowns, so options
// are always driven by the data rather than hardcoded.
export const eventTypes = Array.from(new Set(events.map((e) => e.type)));
export const eventLocations = Array.from(new Set(events.map((e) => e.location)));
export const eventYears = Array.from(new Set(events.map((e) => e.year))).sort();
export const eventMonths = Array.from(new Set(events.map((e) => e.month)));