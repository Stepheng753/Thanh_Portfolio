export type PhotoGroup = 'myself' | 'family' | 'friends' | 'daily';

export interface TimelineMilestone {
  id: string;
  date: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: 'birth' | 'education' | 'marriage' | 'journey';
  badge: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  caption: string;
  group: PhotoGroup;
  groupLabel: string;
  imageUrl: string;
  location?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  icon: 'youtube' | 'tiktok' | 'email';
  description: string;
}

export interface ProfileInfo {
  name: string;
  role: string;
  heroHeadline: string;
  heroSubtitle: string;
  aboutStory: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  tag: string;
  avatarInitials: string;
  avatarColor: string;
  quote: string;
  rating?: number;
}

export interface MasonryItem {
  id: string;
  img: string;
  url?: string;
  height: number;
  title?: string;
  countryId?: string;
  countryName?: string;
  location?: string;
  caption?: string;
}

export interface TravelDestination {
  id: string;
  country: string;
  flag: string;
  image: string;
  highlight: string;
  description: string;
  cities: string[];
  photos: MasonryItem[];
}

export interface FamilyPhotoItem {
  id: string;
  title: string;
  caption: string;
  category: 'husband' | 'big_family';
  categoryLabel: string;
  imageUrl: string;
  location?: string;
  date?: string;
}

export interface YouTubeVideoPreview {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  url: string;
}
