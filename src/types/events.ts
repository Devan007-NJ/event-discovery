export interface Event {
  id: string;
  title: string;
  day: string;          // "Friday"
  date: string;          // "23/03/26" - display format
  isoDate: string;        // "2026-03-23" - for sorting/filtering
  price: string;          // "INR 999"
  venue: string;           // "Open Air Theatre NITC"
  posterImage: string;    // "/images/events/valorant-classic.png"
  type: string;             // "Esports" - used by TYPE filter
  location: string;         // "NITC Campus" - used by WHERE filter
  month: string;             // "March" - used for section grouping
  year: number;               // 2026 - used by YEAR filter
}
 