
import { COMFORTING_VERSES, FEAST_VERSES, DailyVerse } from '../data/dailyInsights';
import { COMFORTING_VERSES_AR, FEAST_VERSES_AR } from '../data/dailyInsightsArabic';
import { fetchSynaxariumData } from './synaxariumService';
import { Language } from '../types';

/**
 * Returns the stable daily insight for a given date.
 * Prioritizes Church feasts, otherwise cycles through comforting verses.
 */
export const getDailyInsight = async (date: Date, lang: Language = Language.ENGLISH): Promise<DailyVerse> => {
  const isAr = lang === Language.ARABIC;
  const feastSource = isAr ? FEAST_VERSES_AR : FEAST_VERSES;
  const comfortingSource = isAr ? COMFORTING_VERSES_AR : COMFORTING_VERSES;

  // 1. Check for feasts
  const synaxData = await fetchSynaxariumData(date);
  if (synaxData.events && synaxData.events.length > 0) {
    // Try to match the event name to our FEAST_VERSES map
    for (const event of synaxData.events) {
      if (feastSource[event]) {
        return feastSource[event];
      }
    }
  }

  // 2. Fallback to stable daily rotation
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const index = dayOfYear % comfortingSource.length;
  return comfortingSource[index];
};
