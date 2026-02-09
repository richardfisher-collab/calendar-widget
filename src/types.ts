
export interface MatchEvent {
  id: string;
  opponent: string;
  date: string;
  month: string;
  locationType: 'HOME' | 'AWAY';
  times: string;
  isTourney?: boolean;
  ticketLink?: string;
}

export type ScheduleFilter = 'All' | 'Home' | 'Away' | 'Tourney';

// Fix: Exporting EventItem which was missing and causing a compilation error in EventCard.tsx
export interface EventItem {
  id: string;
  title: string;
  category: string;
  attendees: number;
  imageUrl: string;
  date: string;
  price: string;
  description: string;
  location: string;
}

// Fix: Exporting Category which was missing and causing a compilation error in FilterBar.tsx
export type Category = 'All' | 'Tech' | 'Music' | 'Art' | 'Food' | 'Sports';
