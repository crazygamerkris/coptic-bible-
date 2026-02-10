
import { CopticDayData, SynaxariumStory } from '../types';
import { COPTIC_FIXED_DATA } from '../data/copticData';
import { getMoveableFeasts } from './computusService';

export interface ExtendedCopticDayData extends CopticDayData {
  majorFeasts: string[];
  commemorations: string[];
}

/**
 * Enhanced Synaxarium Service
 * Uses a comprehensive 365-day Gregorian-to-Coptic lookup table.
 */
export const fetchSynaxariumData = async (date: Date): Promise<ExtendedCopticDayData> => {
  const year = date.getUTCFullYear();
  const isoDate = date.toISOString().split('T')[0];
  
  // Create Gregorian lookup key "MM-DD"
  const monthStr = (date.getUTCMonth() + 1).toString().padStart(2, '0');
  const dayStr = date.getUTCDate().toString().padStart(2, '0');
  const mmddKey = `${monthStr}-${dayStr}`;

  let majorFeasts: string[] = [];
  let commemorations: string[] = [];
  let copticDateLabel = "Synaxarium";

  // 1. Primary Lookup: Comprehensive Fixed Record
  const entry = COPTIC_FIXED_DATA[mmddKey];
  if (entry) {
    copticDateLabel = entry.copticDate;
    if (entry.events) {
      majorFeasts.push(...entry.events);
    }
    if (entry.synaxarium) {
      commemorations.push(...entry.synaxarium.map(s => s.title));
    }
  }

  // 2. Moveable Feasts (Lent, Easter, etc.)
  const moveableFeastsMap = getMoveableFeasts(year);
  const moveableEvent = moveableFeastsMap.get(isoDate);
  if (moveableEvent) {
    majorFeasts.push(moveableEvent);
  }

  // UI Fallback
  if (majorFeasts.length === 0 && commemorations.length === 0) {
    commemorations.push("Commemoration of the assembly of saints");
  }

  return {
    copticDate: copticDateLabel,
    events: [...majorFeasts, ...commemorations],
    majorFeasts,
    commemorations,
    synaxarium: [] // Titles only
  };
};
