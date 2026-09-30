
import { Language } from '../types';

export const COPTIC_API_BASE_URL = 'https://api.coptic.io/api';

export interface CopticCalendarDate {
  dateString: string;
  day: number;
  month: number;
  year: number;
  monthString: string;
}

export interface ReadingVerse {
  num: number;
  text: string;
}

export interface ReadingChapter {
  chapterNum: number;
  verses: ReadingVerse[];
}

export interface ReadingPassage {
  bookName: string;
  chapters: ReadingChapter[];
}

export interface KatamerosReadings {
  fullDate?: string;
  synaxariumLanguage?: string;
  celebrations?: any[];
  Synaxarium?: any[];
  Prophecies?: ReadingPassage[] | null;
  VPsalm?: ReadingPassage[] | null;
  VGospel?: ReadingPassage[] | null;
  MPsalm?: ReadingPassage[] | null;
  MGospel?: ReadingPassage[] | null;
  Pauline?: ReadingPassage[] | null;
  Catholic?: ReadingPassage[] | null;
  Acts?: ReadingPassage[] | null;
  LPsalm?: ReadingPassage[] | null;
  LGospel?: ReadingPassage[] | null;
  EPPsalm?: ReadingPassage[] | null;
  EPGospel?: ReadingPassage[] | null;
  reference?: Record<string, string>;
}

export interface SynaxariumItem {
  id?: string;
  name: string;
  url?: string;
  text?: string;
  copticDate?: {
    dateString?: string;
    day?: number;
    monthString?: string;
  };
}

export interface FastingInfo {
  isFasting: boolean;
  fastType: string;
  description: string;
}

export interface SeasonInfo {
  date: string;
  season: string;
  description: string;
  isFasting: boolean;
}

export interface CelebrationItem {
  id?: number | string;
  name: string;
  periodType?: string;
  type?: string;
  isMoveable?: boolean;
}

export interface AgpeyaHourSummary {
  id: string;
  name: string;
  englishName: string;
  traditionalTime: string;
  introduction?: string;
}

export interface AgpeyaPsalmItem {
  reference: string;
  title: string;
  verses: { num: number; text: string }[];
}

export interface AgpeyaGospel {
  reference?: string;
  rubric?: string;
  verses?: { num?: number; text: string }[];
  content?: string[];
}

export interface AgpeyaLitanies {
  title?: string;
  content?: string[];
  pieces?: { title: string; text: string }[];
}

export interface AgpeyaWatch {
  id: string;
  name: string;
  theme: string;
  psalmsIntro?: string;
  psalms?: AgpeyaPsalmItem[];
  gospel?: AgpeyaGospel;
  litanies?: AgpeyaLitanies;
  closing?: { content?: string[] };
}

export interface AgpeyaHourDetail {
  id: string;
  name: string;
  englishName: string;
  traditionalTime: string;
  introduction?: string;
  opening?: { title?: string; content: string[] };
  hourIntro?: { title?: string; content: string[] };
  comeLetUsWorship?: { title?: string; content: string[] };
  thanksgiving?: { title?: string; content: string[] };
  introductoryPsalm?: { title?: string; reference?: string; verses: { num: number; text: string }[] };
  psalmsIntro?: { title?: string; content?: string[] | string } | string;
  psalms?: AgpeyaPsalmItem[];
  gospel?: AgpeyaGospel;
  litanies?: AgpeyaLitanies;
  lordsPrayer?: { title?: string; content: string[] };
  closing?: { title?: string; content: string[] };
  watches?: AgpeyaWatch[];
}

/**
 * Format Date to YYYY-MM-DD
 */
export const formatDateISO = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// In-memory cache
const cache = new Map<string, any>();

async function fetchJson<T>(endpoint: string): Promise<T | null> {
  const url = `${COPTIC_API_BASE_URL}${endpoint}`;
  if (cache.has(url)) {
    return cache.get(url) as T;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    cache.set(url, data);
    return data as T;
  } catch (err) {
    console.warn(`Coptic API request failed for ${url}:`, err);
    return null;
  }
}

/**
 * Calendar Endpoints
 * GET /calendar
 * GET /calendar/:date
 * GET /calendar/month/:year/:month
 */
export const fetchCopticDate = async (date: Date, lang: Language = Language.ENGLISH): Promise<CopticCalendarDate | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<CopticCalendarDate>(`/calendar/${iso}${langParam}`);
};

export const fetchTodayCopticCalendar = async (lang: Language = Language.ENGLISH): Promise<CopticCalendarDate | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<CopticCalendarDate>(`/calendar${langParam}`);
};

export const fetchMonthCopticCalendar = async (year: number, month: number, lang: Language = Language.ENGLISH): Promise<any | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<any>(`/calendar/month/${year}/${month}${langParam}`);
};

/**
 * Synaxarium Endpoints
 * GET /synaxarium/:date
 * GET /synaxarium/coptic/:copticDate
 * GET /synaxarium/search/query
 */
export const fetchSynaxariumForDate = async (date: Date, lang: Language = Language.ENGLISH): Promise<SynaxariumItem[] | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<SynaxariumItem[]>(`/synaxarium/${iso}${langParam}`);
};

export const fetchSynaxariumByCopticDate = async (copticDate: string, lang: Language = Language.ENGLISH): Promise<SynaxariumItem[] | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<SynaxariumItem[]>(`/synaxarium/coptic/${encodeURIComponent(copticDate)}${langParam}`);
};

export const searchSynaxariumSaints = async (query: string, lang: Language = Language.ENGLISH): Promise<SynaxariumItem[] | null> => {
  if (!query.trim()) return null;
  const langParam = lang === Language.ARABIC ? '&lang=ar' : '&lang=en';
  return fetchJson<SynaxariumItem[]>(`/synaxarium/search/query?q=${encodeURIComponent(query)}${langParam}`);
};

/**
 * Katameros Daily Scripture Readings
 * GET /readings
 * GET /readings/:date
 * GET /readings/:date?detailed=true
 */
export const fetchKatamerosReadings = async (date: Date, lang: Language = Language.ENGLISH): Promise<KatamerosReadings | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '&lang=ar' : '&lang=en';
  return fetchJson<KatamerosReadings>(`/readings/${iso}?detailed=true${langParam}`);
};

export const fetchTodayKatamerosReadings = async (lang: Language = Language.ENGLISH): Promise<KatamerosReadings | null> => {
  const langParam = lang === Language.ARABIC ? '&lang=ar' : '&lang=en';
  return fetchJson<KatamerosReadings>(`/readings?detailed=true${langParam}`);
};

/**
 * Celebrations & Feasts
 * GET /celebrations
 * GET /celebrations/:date
 * GET /celebrations/upcoming/list
 */
export const fetchCelebrationsForDate = async (date: Date, lang: Language = Language.ENGLISH): Promise<CelebrationItem[] | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<CelebrationItem[]>(`/celebrations/${iso}${langParam}`);
};

export const fetchAllCelebrations = async (lang: Language = Language.ENGLISH): Promise<CelebrationItem[] | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<CelebrationItem[]>(`/celebrations${langParam}`);
};

export const fetchUpcomingCelebrations = async (days = 30, lang: Language = Language.ENGLISH): Promise<CelebrationItem[] | null> => {
  const langParam = lang === Language.ARABIC ? '&lang=ar' : '&lang=en';
  return fetchJson<CelebrationItem[]>(`/celebrations/upcoming/list?days=${days}${langParam}`);
};

/**
 * Fasting Endpoints
 * GET /fasting/:date
 * GET /fasting/calendar/:year
 */
export const fetchFastingForDate = async (date: Date, lang: Language = Language.ENGLISH): Promise<FastingInfo | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<FastingInfo>(`/fasting/${iso}${langParam}`);
};

export const fetchYearFastingCalendar = async (year: number, lang: Language = Language.ENGLISH): Promise<any | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<any>(`/fasting/calendar/${year}${langParam}`);
};

/**
 * Seasons Endpoints
 * GET /season
 * GET /season/:date
 * GET /season/year/:year
 */
export const fetchSeasonForDate = async (date: Date, lang: Language = Language.ENGLISH): Promise<SeasonInfo | null> => {
  const iso = formatDateISO(date);
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<SeasonInfo>(`/season/${iso}${langParam}`);
};

export const fetchTodaySeason = async (lang: Language = Language.ENGLISH): Promise<SeasonInfo | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<SeasonInfo>(`/season${langParam}`);
};

export const fetchYearSeasons = async (year: number, lang: Language = Language.ENGLISH): Promise<any | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<any>(`/season/year/${year}${langParam}`);
};

/**
 * Agpeya Endpoints
 * GET /agpeya
 * GET /agpeya/hours
 * GET /agpeya/:hour
 * GET /agpeya/midnight/watch/:watch
 */
export const fetchAgpeyaHoursList = async (lang: Language = Language.ENGLISH): Promise<AgpeyaHourSummary[] | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<AgpeyaHourSummary[]>(`/agpeya/hours${langParam}`);
};

export const fetchCurrentPrayerHour = async (lang: Language = Language.ENGLISH): Promise<AgpeyaHourDetail | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<AgpeyaHourDetail>(`/agpeya${langParam}`);
};

export const fetchAgpeyaHourDetail = async (slug: string, lang: Language = Language.ENGLISH): Promise<AgpeyaHourDetail | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<AgpeyaHourDetail>(`/agpeya/${slug}${langParam}`);
};

export const fetchAgpeyaMidnightWatch = async (watch: number, lang: Language = Language.ENGLISH): Promise<AgpeyaWatch | null> => {
  const langParam = lang === Language.ARABIC ? '?lang=ar' : '?lang=en';
  return fetchJson<AgpeyaWatch>(`/agpeya/midnight/watch/${watch}${langParam}`);
};

/**
 * Tasbeha Endpoints
 * GET /tasbeha
 * GET /tasbeha/:day
 */
export const fetchTasbeha = async (date?: Date, lang: string = 'en'): Promise<any | null> => {
  const dateParam = date ? `&date=${formatDateISO(date)}` : '';
  return fetchJson<any>(`/tasbeha?lang=${lang}${dateParam}`);
};

export const fetchTasbehaDay = async (day: string, date?: Date, lang: string = 'en'): Promise<any | null> => {
  const dateParam = date ? `?date=${formatDateISO(date)}&lang=${lang}` : `?lang=${lang}`;
  return fetchJson<any>(`/tasbeha/${day}${dateParam}`);
};

/**
 * Unified Search across Bible, Synaxarium, and Agpeya
 * GET /search
 */
export const searchCopticContent = async (query: string, categories = 'bible,synaxarium,agpeya'): Promise<any | null> => {
  if (!query.trim()) return null;
  return fetchJson<any>(`/search?q=${encodeURIComponent(query)}&categories=${categories}`);
};
