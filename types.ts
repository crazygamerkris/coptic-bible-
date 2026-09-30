
export enum Language {
  ENGLISH = 'en',
  ARABIC = 'ar'
}

export enum Theme {
  LIGHT_BLUE = 'light-blue',
  DARK_BLUE = 'dark-blue',
  BLACK_GOLD = 'black-gold',
  PARCHMENT = 'parchment',
  MONASTERY = 'monastery',
  CRIMSON = 'crimson',
  MIDNIGHT = 'midnight'
}

export interface UserProfile {
  uid: string;
  email: string | null;
  selectedBook: string;
  selectedChapter: number;
  completedChapters: string[];
  lastSync: number;
}

export interface Verse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface Bookmark {
  id: string;
  verse: Verse;
  createdAt: number;
}

export interface Highlight {
  id: string; // book-chapter-verse
  color: string;
}

export interface BibleBook {
  id: string;
  nameEn: string;
  nameAr: string;
  chapters: number;
}

export interface SynaxariumStory {
  title: string;
  htmlContent: string;
}

export interface SynaxariumEntry {
  id?: string;
  name: string;
  url?: string;
  text?: string;
  copticDate?: string;
}

export interface CelebrationItem {
  id?: number | string;
  name: string;
  periodType?: string;
  type?: string;
  isMoveable?: boolean;
}

export interface KatamerosSectionItem {
  sectionKey: string;
  sectionTitle: string;
  bookName: string;
  bookId?: string;
  chapterNum?: number;
  reference: string;
  text: string;
  verses: Array<{ num: number; text: string }>;
}

export interface CopticDayData {
  copticDate: string;
  events: string[];
  synaxarium: SynaxariumStory[];
}

export interface ExtendedCopticDayData extends CopticDayData {
  majorFeasts: string[];
  commemorations: string[];
  copticDay?: number;
  copticMonth?: number;
  copticMonthString?: string;
  fastingInfo?: {
    isFasting: boolean;
    fastType: string;
    description: string;
  } | null;
  seasonInfo?: {
    date: string;
    season: string;
    description: string;
    isFasting: boolean;
  } | null;
  celebrations?: CelebrationItem[];
  synaxariumEntries?: SynaxariumEntry[];
  katamerosSections?: KatamerosSectionItem[];
  katameros?: any;
}
