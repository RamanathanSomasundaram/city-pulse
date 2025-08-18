export type EventItem = {
  id: string;
  title: string;
  date: string;
  time?: string;
  city?: string;
  venue?: string;
  lat: number | null;
  lng: number | null;
  image: string | null;
  raw?: any; // Ticketmaster raw
};

export type SearchQuery = {
  keyword?: string;
  city?: string;
  page?: number;
};
