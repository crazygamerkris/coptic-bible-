
import { BibleBook, Theme } from './types';

export interface BibleBookExtended extends BibleBook {
  bollsId: number;
}

export const BIBLE_BOOKS: BibleBookExtended[] = [
  { id: 'GEN', nameEn: 'Genesis', nameAr: 'تكوين', chapters: 50, bollsId: 1 },
  { id: 'EXO', nameEn: 'Exodus', nameAr: 'خروج', chapters: 40, bollsId: 2 },
  { id: 'LEV', nameEn: 'Leviticus', nameAr: 'لاويين', chapters: 27, bollsId: 3 },
  { id: 'NUM', nameEn: 'Numbers', nameAr: 'عدد', chapters: 36, bollsId: 4 },
  { id: 'DEU', nameEn: 'Deuteronomy', nameAr: 'تثنية', chapters: 34, bollsId: 5 },
  { id: 'JOS', nameEn: 'Joshua', nameAr: 'يشوع', chapters: 24, bollsId: 6 },
  { id: 'JDG', nameEn: 'Judges', nameAr: 'قضاة', chapters: 21, bollsId: 7 },
  { id: 'RUT', nameEn: 'Ruth', nameAr: 'راعوث', chapters: 4, bollsId: 8 },
  { id: '1SA', nameEn: '1 Samuel', nameAr: 'صموئيل الأول', chapters: 31, bollsId: 9 },
  { id: '2SA', nameEn: '2 Samuel', nameAr: 'صموئيل الثاني', chapters: 24, bollsId: 10 },
  { id: '1KI', nameEn: '1 Kings', nameAr: 'ملوك الأول', chapters: 22, bollsId: 11 },
  { id: '2KI', nameEn: '2 Kings', nameAr: 'ملوك الثاني', chapters: 25, bollsId: 12 },
  { id: '1CH', nameEn: '1 Chronicles', nameAr: 'أخبار الأيام الأول', chapters: 29, bollsId: 13 },
  { id: '2CH', nameEn: '2 Chronicles', nameAr: 'أخبار الأيام الثاني', chapters: 36, bollsId: 14 },
  { id: 'EZR', nameEn: 'Ezra', nameAr: 'عزرا', chapters: 10, bollsId: 15 },
  { id: 'NEH', nameEn: 'Nehemiah', nameAr: 'نحميا', chapters: 13, bollsId: 16 },
  { id: 'EST', nameEn: 'Esther', nameAr: 'أستير', chapters: 10, bollsId: 17 },
  { id: 'JOB', nameEn: 'Job', nameAr: 'أيوب', chapters: 42, bollsId: 18 },
  { id: 'PSA', nameEn: 'Psalms', nameAr: 'مزامير', chapters: 150, bollsId: 19 },
  { id: 'PRO', nameEn: 'Proverbs', nameAr: 'أمثال', chapters: 31, bollsId: 20 },
  { id: 'ECC', nameEn: 'Ecclesiastes', nameAr: 'جامعة', chapters: 12, bollsId: 21 },
  { id: 'SNG', nameEn: 'Song of Solomon', nameAr: 'نشيد الأنشاد', chapters: 8, bollsId: 22 },
  { id: 'ISA', nameEn: 'Isaiah', nameAr: 'إشعياء', chapters: 66, bollsId: 23 },
  { id: 'JER', nameEn: 'Jeremiah', nameAr: 'إرميا', chapters: 52, bollsId: 24 },
  { id: 'LAM', nameEn: 'Lamentations', nameAr: 'مراثي إرميا', chapters: 5, bollsId: 25 },
  { id: 'EZK', nameEn: 'Ezekiel', nameAr: 'حزقيال', chapters: 48, bollsId: 26 },
  { id: 'DAN', nameEn: 'Daniel', nameAr: 'دانيال', chapters: 12, bollsId: 27 },
  { id: 'HOS', nameEn: 'Hosea', nameAr: 'هوشع', chapters: 14, bollsId: 28 },
  { id: 'JOL', nameEn: 'Joel', nameAr: 'يوئيل', chapters: 3, bollsId: 29 },
  { id: 'AMO', nameEn: 'Amos', nameAr: 'عاموس', chapters: 9, bollsId: 30 },
  { id: 'OBA', nameEn: 'Obadiah', nameAr: 'عوبديا', chapters: 1, bollsId: 31 },
  { id: 'JON', nameEn: 'Jonah', nameAr: 'يونان', chapters: 4, bollsId: 32 },
  { id: 'MIC', nameEn: 'Micah', nameAr: 'ميخا', chapters: 7, bollsId: 33 },
  { id: 'NAM', nameEn: 'Nahum', nameAr: 'ناحوم', chapters: 3, bollsId: 34 },
  { id: 'HAB', nameEn: 'Habakkuk', nameAr: 'حبقوق', chapters: 3, bollsId: 35 },
  { id: 'ZEP', nameEn: 'Zephaniah', nameAr: 'صفنيا', chapters: 3, bollsId: 36 },
  { id: 'HAG', nameEn: 'Haggai', nameAr: 'حجي', chapters: 2, bollsId: 37 },
  { id: 'ZEC', nameEn: 'Zechariah', nameAr: 'زكريا', chapters: 14, bollsId: 38 },
  { id: 'MAL', nameEn: 'Malachi', nameAr: 'ملاخي', chapters: 4, bollsId: 39 },
  { id: 'MAT', nameEn: 'Matthew', nameAr: 'متى', chapters: 28, bollsId: 40 },
  { id: 'MRK', nameEn: 'Mark', nameAr: 'مرقس', chapters: 16, bollsId: 41 },
  { id: 'LUK', nameEn: 'Luke', nameAr: 'لوقا', chapters: 24, bollsId: 42 },
  { id: 'JHN', nameEn: 'John', nameAr: 'يوحنا', chapters: 21, bollsId: 43 },
  { id: 'ACT', nameEn: 'Acts', nameAr: 'أعمال الرسل', chapters: 28, bollsId: 44 },
  { id: 'ROM', nameEn: 'Romans', nameAr: 'رومية', chapters: 16, bollsId: 45 },
  { id: '1CO', nameEn: '1 Corinthians', nameAr: 'كورنثوس الأولى', chapters: 16, bollsId: 46 },
  { id: '2CO', nameEn: '2 Corinthians', nameAr: 'كورنثوس الثانية', chapters: 13, bollsId: 47 },
  { id: 'GAL', nameEn: 'Galatians', nameAr: 'غلاطية', chapters: 6, bollsId: 48 },
  { id: 'EPH', nameEn: 'Ephesians', nameAr: 'أفسس', chapters: 6, bollsId: 49 },
  { id: 'PHP', nameEn: 'Philippians', nameAr: 'فيلبي', chapters: 4, bollsId: 50 },
  { id: 'COL', nameEn: 'Colossians', nameAr: 'كولوسي', chapters: 4, bollsId: 51 },
  { id: '1TH', nameEn: '1 Thessalonians', nameAr: 'تسالونيكي الأولى', chapters: 5, bollsId: 52 },
  { id: '2TH', nameEn: '2 Thessalonians', nameAr: 'تسالونيكي الثانية', chapters: 3, bollsId: 53 },
  { id: '1TI', nameEn: '1 Timothy', nameAr: 'تيموثاوس الأولى', chapters: 6, bollsId: 54 },
  { id: '2TI', nameEn: '2 Timothy', nameAr: 'تيموثاوس الثانية', chapters: 4, bollsId: 55 },
  { id: 'TIT', nameEn: 'Titus', nameAr: 'تيطس', chapters: 3, bollsId: 56 },
  { id: 'PHM', nameEn: 'Philemon', nameAr: 'فليمون', chapters: 1, bollsId: 57 },
  { id: 'HEB', nameEn: 'Hebrews', nameAr: 'عبرانيين', chapters: 13, bollsId: 58 },
  { id: 'JAS', nameEn: 'James', nameAr: 'يعقوب', chapters: 5, bollsId: 59 },
  { id: '1PE', nameEn: '1 Peter', nameAr: 'بطرس الأولى', chapters: 5, bollsId: 60 },
  { id: '2PE', nameEn: '2 Peter', nameAr: 'بطرس الثانية', chapters: 3, bollsId: 61 },
  { id: '1JN', nameEn: '1 John', nameAr: 'يوحنا الأولى', chapters: 5, bollsId: 62 },
  { id: '2JN', nameEn: '2 John', nameAr: 'يوحنا الثانية', chapters: 1, bollsId: 63 },
  { id: '3JN', nameEn: '3 John', nameAr: 'يوحنا الثالثة', chapters: 1, bollsId: 64 },
  { id: 'JUD', nameEn: 'Jude', nameAr: 'يهوذا', chapters: 1, bollsId: 65 },
  { id: 'REV', nameEn: 'Revelation', nameAr: 'رؤيا يوحنا', chapters: 22, bollsId: 66 },
];

export interface ThemeConfig {
  name: string;
  subtitle: string;
  bg: string;
  text: string;
  primary: string;
  secondary: string;
  border: string;
  accent: string;
  muted: string;
  cardBg: string;
  pillActive: string;
  isDark: boolean;
  glow: string;
}

export const THEMES: Record<Theme, ThemeConfig> = {
  [Theme.LIGHT_BLUE]: {
    name: 'Studio Silver & Sapphire',
    subtitle: 'Crisp Apple Ceramic with Ocean Sapphire',
    bg: 'bg-[#fbfbfd]',
    text: 'text-neutral-900',
    primary: 'blue-600',
    secondary: 'bg-white/80 backdrop-blur-xl',
    border: 'border-neutral-200/80',
    accent: 'bg-blue-500/10 text-blue-700',
    muted: 'text-neutral-500',
    cardBg: 'bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)]',
    pillActive: 'bg-blue-600 text-white shadow-md shadow-blue-500/20',
    isDark: false,
    glow: 'rgba(37, 99, 235, 0.15)'
  },
  [Theme.DARK_BLUE]: {
    name: 'Midnight Titanium',
    subtitle: 'Deep Obsidian Space with Cool Sapphire Aura',
    bg: 'bg-[#060913]',
    text: 'text-slate-100',
    primary: 'sky-400',
    secondary: 'bg-[#0f172a]/75 backdrop-blur-2xl',
    border: 'border-slate-800/80',
    accent: 'bg-sky-500/15 text-sky-300',
    muted: 'text-slate-400',
    cardBg: 'bg-[#0d1527]/90 shadow-[0_4px_30px_rgba(0,0,0,0.4)]',
    pillActive: 'bg-sky-500 text-slate-950 font-bold shadow-lg shadow-sky-500/20',
    isDark: true,
    glow: 'rgba(56, 189, 248, 0.18)'
  },
  [Theme.BLACK_GOLD]: {
    name: 'Space Black & Gold',
    subtitle: 'Apple Watch Ultra Finish with Radiant Coptic Gold',
    bg: 'bg-[#050506]',
    text: 'text-amber-50',
    primary: 'amber-400',
    secondary: 'bg-[#111115]/85 backdrop-blur-2xl',
    border: 'border-amber-500/20',
    accent: 'bg-amber-400/15 text-amber-300',
    muted: 'text-amber-200/60',
    cardBg: 'bg-[#0f0f13]/90 shadow-[0_4px_30px_rgba(0,0,0,0.5)]',
    pillActive: 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/25',
    isDark: true,
    glow: 'rgba(251, 191, 36, 0.22)'
  },
  [Theme.PARCHMENT]: {
    name: 'Starlight Parchment',
    subtitle: 'Fine Editorial Warm Vellum with Bronze Accents',
    bg: 'bg-[#f7f3e8]',
    text: 'text-[#2b2417]',
    primary: 'amber-800',
    secondary: 'bg-[#fffcf4]/85 backdrop-blur-xl',
    border: 'border-[#e3d8be]',
    accent: 'bg-[#ebe1c8] text-[#3e3321]',
    muted: 'text-[#75664b]',
    cardBg: 'bg-[#fefaf0] shadow-[0_4px_24px_rgba(43,36,23,0.05)]',
    pillActive: 'bg-[#43351f] text-[#faf6ee] shadow-md shadow-amber-950/20',
    isDark: false,
    glow: 'rgba(180, 130, 60, 0.15)'
  },
  [Theme.MONASTERY]: {
    name: 'Natural Titanium',
    subtitle: 'Sleek Sandblasted Metal with Muted Granite',
    bg: 'bg-[#ece9e2]',
    text: 'text-stone-900',
    primary: 'stone-700',
    secondary: 'bg-[#f8f7f4]/85 backdrop-blur-xl',
    border: 'border-stone-300/80',
    accent: 'bg-stone-300/60 text-stone-900',
    muted: 'text-stone-500',
    cardBg: 'bg-[#faf9f6] shadow-[0_4px_20px_rgba(0,0,0,0.04)]',
    pillActive: 'bg-stone-800 text-stone-100 shadow-md shadow-stone-900/20',
    isDark: false,
    glow: 'rgba(120, 113, 108, 0.15)'
  },
  [Theme.CRIMSON]: {
    name: 'Imperial Velvet Crimson',
    subtitle: 'Royal Sanctuary Burgundy with Polished Brass',
    bg: 'bg-[#120306]',
    text: 'text-rose-50',
    primary: 'amber-400',
    secondary: 'bg-[#22070c]/85 backdrop-blur-2xl',
    border: 'border-rose-900/40',
    accent: 'bg-rose-500/15 text-rose-300',
    muted: 'text-rose-300/65',
    cardBg: 'bg-[#1d060a]/90 shadow-[0_4px_30px_rgba(0,0,0,0.6)]',
    pillActive: 'bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/25',
    isDark: true,
    glow: 'rgba(244, 63, 94, 0.2)'
  },
  [Theme.MIDNIGHT]: {
    name: 'Pure Obsidian OLED',
    subtitle: 'Pitch Matte Black with Frost Titanium Sheen',
    bg: 'bg-[#000000]',
    text: 'text-zinc-100',
    primary: 'zinc-100',
    secondary: 'bg-[#0e0e11]/85 backdrop-blur-2xl',
    border: 'border-zinc-800/90',
    accent: 'bg-zinc-800/60 text-zinc-100',
    muted: 'text-zinc-400',
    cardBg: 'bg-[#0b0b0e]/95 shadow-[0_4px_30px_rgba(0,0,0,0.7)]',
    pillActive: 'bg-zinc-100 text-neutral-950 font-bold shadow-lg shadow-white/15',
    isDark: true,
    glow: 'rgba(255, 255, 255, 0.15)'
  }
};
