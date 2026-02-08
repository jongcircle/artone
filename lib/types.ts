// Database Enums
export type EventType = 'exhibition' | 'classic_concert' | 'opera' | 'musical' | 'theater' | 'other';
export type EventStatus = 'draft' | 'published' | 'archived';
export type UserRole = 'user' | 'admin';

// Database Tables
export interface Venue {
  id: string;
  name: string;
  address: string | null;
  district: string | null;
  latitude: number | null;
  longitude: number | null;
  description: string | null;
  image_url: string | null;
  website: string | null;
  phone: string | null;
  capacity: number | null;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  venue_id: string | null;
  title: string;
  subtitle: string | null;
  description: string | null;
  event_type: EventType;
  category: string | null;
  mood_tags: string[];
  tags: string[];
  image_url: string | null;
  thumbnail_url: string | null;
  gallery_urls: string[];
  price_min: number | null;
  price_max: number | null;
  is_free: boolean;
  booking_url: string | null;
  featured_flag: boolean;
  curated_score: number;
  status: EventStatus;
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at: string;
  venue?: Venue; // Joined relation
}

export interface EventDatetime {
  id: string;
  event_id: string;
  datetime: string;
  available_seats: number | null;
  is_sold_out: boolean;
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  event_id: string;
  created_at: string;
}

export interface WeekendBoardItem {
  id: string;
  user_id: string;
  event_id: string | null;
  title: string;
  content: string | null;
  image_url: string | null;
  scheduled_date: string;
  created_at: string;
  updated_at: string;
}

export interface Pairing {
  id: string;
  event_id_1: string;
  event_id_2: string;
  pairing_reason: string | null;
  pairing_score: number;
  created_at: string;
}

export interface UserRoleRecord {
  id: string;
  user_id: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// Form Types
export interface EventFormData {
  venue_id: string | null;
  title: string;
  subtitle: string;
  description: string;
  event_type: EventType;
  category: string;
  mood_tags: string[];
  tags: string[];
  image_url: string;
  thumbnail_url: string;
  price_min: number | null;
  price_max: number | null;
  is_free: boolean;
  booking_url: string;
  featured_flag: boolean;
  curated_score: number;
  status: EventStatus;
  start_date: string;
  end_date: string;
}

// Filter Types
export interface EventFilters {
  search?: string;
  event_type?: EventType;
  status?: EventStatus;
  featured_only?: boolean;
  start_date?: string;
  end_date?: string;
}
