export interface PhotoItem {
  id: string;
  title: string;
  url: string;
  category: 'early' | 'family' | 'travel' | 'grandkids' | 'golden';
  caption?: string;
  year?: string;
  location?: string;
  blurHash?: string;
}

export interface GuestbookMessage {
  id: string;
  author: string;
  relationship: string;
  message: string;
  date: string;
  avatarUrl?: string;
  color?: 'cream' | 'blush' | 'sage' | 'gold';
  sticker?: string;
}

export interface CelebrationConfig {
  lolaName: string;
  age: number;
  birthDate: string;
  heroQuote: string;
  familySignatures: string[];
}
