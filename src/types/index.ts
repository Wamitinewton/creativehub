export interface Organizer {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  verified: boolean;
  followersCount: number;
  socialHandle?: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  website?: string;
  tier: 'gold' | 'silver' | 'community';
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  description: string;
}

export interface EventLocation {
  venue: string;
  city: string;
  country: string;
  address: string;
  isOnline: boolean;
}

export interface Event {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  date: string;
  endDate?: string;
  location: EventLocation;
  categoryId: string;
  tags: string[];
  organizer: Organizer;
  partners: Partner[];
  attendeeCount: number;
  capacity: number;
  isFeatured: boolean;
  isFree: boolean;
  ticketPrice?: number;
  currency?: string;
  status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
}
