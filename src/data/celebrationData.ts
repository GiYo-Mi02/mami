import { CelebrationConfig, GuestbookMessage, PhotoItem } from '../types';
import photosManifest from './photos.json';

export const initialConfig: CelebrationConfig = {
  lolaName: "Mami Angie",
  age: 80,
  birthDate: "August 2, 1946",
  heroQuote: "A lifetime of quiet grace, unconditional love, and endless warmth that holds our family together.",
  familySignatures: [
    "Love from,",
    "The Corpuz Family",
    "Children: Eliza, Sydney, Daniel",
    "Grandchildren: Louise, Jaira, Nikki, Joshua, Andrea, Gavin"
  ]
};

interface RawPhotoManifestItem {
  path: string;
  category: 'early' | 'family' | 'travel' | 'grandkids' | 'golden';
  title?: string;
  year?: string;
  location?: string;
  caption?: string;
}

function deriveTitle(filename: string, category: string, index: number): string {
  const basename = filename.replace(/\.[^/.]+$/, "");
  const yearMatch = basename.match(/(19\d\d|20\d\d)/);
  if (yearMatch) {
    return `Family Memory (${yearMatch[1]})`;
  }
  const cleanName = basename.replace(/[_-]+/g, ' ').trim();
  if (/^img\s*\d+$/i.test(cleanName)) {
    return `Family Memory #${cleanName.replace(/^img\s*/i, '')}`;
  }
  return cleanName || `Family Memory #${index + 1}`;
}

function deriveYear(filename: string): string | undefined {
  const basename = filename.replace(/\.[^/.]+$/, "");
  const match = basename.match(/(19\d\d|20\d\d)/);
  return match ? match[1] : undefined;
}

export const photoGallery: PhotoItem[] = (photosManifest as RawPhotoManifestItem[]).map((item, idx) => {
  const filename = item.path.split('/').pop() || '';
  const year = item.year || deriveYear(filename);
  const title = item.title || deriveTitle(filename, item.category, idx);

  return {
    id: `photo-${idx + 1}`,
    url: item.path,
    category: item.category,
    title,
    ...(year ? { year } : {}),
    ...(item.location ? { location: item.location } : {}),
    ...(item.caption ? { caption: item.caption } : {})
  };
});

export const initialMessages: GuestbookMessage[] = [
  {
    id: "msg-1",
    author: "Eliza, Sydney & Daniel",
    relationship: "Children",
    message: "Dearest Mami Angie, thank you for your endless love, sacrifices, and guidance that shaped our lives. Happy 80th Birthday! We love you so much!",
    date: "October 24, 2026",
    color: "gold",
    sticker: "👑"
  },
  {
    id: "msg-2",
    author: "Louise & Jaira",
    relationship: "Grandchildren",
    message: "Happy 80th Birthday, Mami Angie! Your warmth, stories, and delicious cooking bring us so much joy every day. God bless you always!",
    date: "October 24, 2026",
    color: "cream",
    sticker: "🌸"
  },
  {
    id: "msg-3",
    author: "Nikki & Joshua",
    relationship: "Grandchildren",
    message: "Dearest Mami Angie, wishing you the happiest 80th birthday! Thank you for always hugging us tight and believing in us. We love you!",
    date: "October 24, 2026",
    color: "blush",
    sticker: "💖"
  },
  {
    id: "msg-4",
    author: "Andrea & Gavin",
    relationship: "Grandchildren",
    message: "Happy Birthday Mami Angie! You are the absolute best grandmother ever. We hope your day is as sweet and radiant as you!",
    date: "October 24, 2026",
    color: "sage",
    sticker: "✨"
  },
  {
    id: "msg-5",
    author: "The Corpuz Family",
    relationship: "Family Legacy",
    message: "To our beloved Mami Angie: 80 years of beauty, grace, and laughter. Thank you for holding our hearts together!",
    date: "October 24, 2026",
    color: "cream",
    sticker: "🌷"
  },
  {
    id: "msg-6",
    author: "Eliza",
    relationship: "Daughter",
    message: "Mami Angie, your strength and kind heart inspire me every day. Wishing you a wonderful 80th birthday filled with blessings!",
    date: "October 24, 2026",
    color: "gold",
    sticker: "🎁"
  },
  {
    id: "msg-7",
    author: "Sydney",
    relationship: "Child",
    message: "Happy 80th, Mami! Thank you for always listening with patience and filling our home with love.",
    date: "October 23, 2026",
    color: "blush",
    sticker: "🍰"
  },
  {
    id: "msg-8",
    author: "Daniel",
    relationship: "Son",
    message: "Happy Birthday Mami Angie! Praying for your good health, long life, and endless happiness!",
    date: "October 24, 2026",
    color: "sage",
    sticker: "🎈"
  }
];
