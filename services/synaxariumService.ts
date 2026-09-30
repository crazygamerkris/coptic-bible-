
import { Language, ExtendedCopticDayData, CelebrationItem, SynaxariumEntry, KatamerosSectionItem } from '../types';
import { COPTIC_FIXED_DATA } from '../data/copticData';
import { COPTIC_FIXED_DATA_AR } from '../data/copticDataArabic';
import { getMoveableFeasts } from './computusService';
import { 
  fetchCopticDate, 
  fetchSynaxariumForDate, 
  fetchCelebrationsForDate, 
  fetchFastingForDate, 
  fetchSeasonForDate, 
  fetchKatamerosReadings,
  KatamerosReadings,
  ReadingPassage,
  FastingInfo,
  SeasonInfo
} from './copticApiService';

export type { ExtendedCopticDayData };

/**
 * Maps common book names to Bible Book IDs
 */
const BOOK_NAME_MAP: Record<string, string> = {
  'Genesis': 'GEN', 'تكوين': 'GEN',
  'Exodus': 'EXO', 'خروج': 'EXO',
  'Leviticus': 'LEV', 'لاويين': 'LEV',
  'Numbers': 'NUM', 'عدد': 'NUM',
  'Deuteronomy': 'DEU', 'تثنية': 'DEU',
  'Psalms': 'PSA', 'مزامير': 'PSA', 'مزمور': 'PSA',
  'Matthew': 'MAT', 'متى': 'MAT',
  'Mark': 'MRK', 'مرقس': 'MRK',
  'Luke': 'LUK', 'لوقا': 'LUK',
  'John': 'JHN', 'يوحنا': 'JHN',
  'Acts': 'ACT', 'أعمال الرسل': 'ACT',
  'Romans': 'ROM', 'رومية': 'ROM',
  '1 Corinthians': '1CO', 'كورنثوس الأولى': '1CO',
  '2 Corinthians': '2CO', 'كورنثوس الثانية': '2CO',
  'Galatians': 'GAL', 'غلاطية': 'GAL',
  'Ephesians': 'EPH', 'أفسس': 'EPH',
  'Philippians': 'PHP', 'فيلبي': 'PHP',
  'Colossians': 'COL', 'كولوسي': 'COL',
  '1 Thessalonians': '1TH', 'تسالونيكي الأولى': '1TH',
  '2 Thessalonians': '2TH', 'تسالونيكي الثانية': '2TH',
  '1 Timothy': '1TI', 'تيموثاوس الأولى': '1TI',
  '2 Timothy': '2TI', 'تيموثاوس الثانية': '2TI',
  'Titus': 'TIT', 'تيطس': 'TIT',
  'Philemon': 'PHM', 'فليمون': 'PHM',
  'Hebrews': 'HEB', 'عبرانيين': 'HEB',
  'James': 'JAS', 'يعقوب': 'JAS',
  '1 Peter': '1PE', 'بطرس الأولى': '1PE',
  '2 Peter': '2PE', 'بطرس الثانية': '2PE',
  '1 John': '1JN', 'يوحنا الأولى': '1JN',
  '2 John': '2JN', 'يوحنا الثانية': '2JN',
  '3 John': '3JN', 'يوحنا الثالثة': '3JN',
  'Jude': 'JUD', 'يهوذا': 'JUD',
  'Revelation': 'REV', 'رؤيا يوحنا': 'REV'
};

const SECTION_TITLE_MAP: Record<string, { en: string; ar: string }> = {
  'VPsalm': { en: 'Vespers Psalm', ar: 'مزمور عشية' },
  'VGospel': { en: 'Vespers Gospel', ar: 'إنجيل عشية' },
  'MPsalm': { en: 'Matins Psalm', ar: 'مزمور باكر' },
  'MGospel': { en: 'Matins Gospel', ar: 'إنجيل باكر' },
  'Pauline': { en: 'Pauline Epistle', ar: 'البولس (رسالة بولس الرسول)' },
  'Catholic': { en: 'Catholic Epistle', ar: 'الكاثوليكون (الرسائل الجامعة)' },
  'Acts': { en: 'Praxis (Acts of Apostles)', ar: 'الإبركسيس (أعمال الرسل)' },
  'LPsalm': { en: 'Liturgy Psalm', ar: 'مزمور القداس' },
  'LGospel': { en: 'Liturgy Gospel', ar: 'إنجيل القداس' },
  'Prophecies': { en: 'Prophecies', ar: 'النبوات' },
  'EPPsalm': { en: 'Evening Prayer Psalm', ar: 'مزمور صلاة الغروب' },
  'EPGospel': { en: 'Evening Prayer Gospel', ar: 'إنجيل صلاة الغروب' }
};

/**
 * Transforms Katameros API readings object into clean UI display sections
 */
function parseKatamerosSections(
  katameros: KatamerosReadings | null, 
  isAr: boolean
): KatamerosSectionItem[] {
  if (!katameros) return [];
  const sections: KatamerosSectionItem[] = [];

  const sectionKeys: Array<keyof KatamerosReadings> = [
    'VPsalm', 'VGospel', 'MPsalm', 'MGospel', 
    'Pauline', 'Catholic', 'Acts', 'LPsalm', 'LGospel', 
    'Prophecies', 'EPPsalm', 'EPGospel'
  ];

  for (const key of sectionKeys) {
    const rawPassages = katameros[key];
    if (rawPassages && Array.isArray(rawPassages) && rawPassages.length > 0) {
      for (const passage of rawPassages as ReadingPassage[]) {
        const bookName = passage.bookName || '';
        const bookId = BOOK_NAME_MAP[bookName] || 'PSA';
        const chapters = passage.chapters || [];
        
        let chapterNum = 1;
        let verseStart = 1;
        let verseEnd = 1;
        const allVerses: Array<{ num: number; text: string }> = [];
        const textParts: string[] = [];

        chapters.forEach((ch, idx) => {
          if (idx === 0) chapterNum = ch.chapterNum || 1;
          const vList = ch.verses || [];
          if (vList.length > 0) {
            if (idx === 0) verseStart = vList[0].num;
            verseEnd = vList[vList.length - 1].num;
            vList.forEach(v => {
              allVerses.push(v);
              textParts.push(`(${v.num}) ${v.text}`);
            });
          }
        });

        const referenceStr = verseStart === verseEnd 
          ? `${bookName} ${chapterNum}:${verseStart}`
          : `${bookName} ${chapterNum}:${verseStart}-${verseEnd}`;

        const titles = SECTION_TITLE_MAP[key as string] || { en: key as string, ar: key as string };
        const sectionTitle = isAr ? titles.ar : titles.en;

        sections.push({
          sectionKey: key as string,
          sectionTitle,
          bookName,
          bookId,
          chapterNum,
          reference: referenceStr,
          text: textParts.join(' '),
          verses: allVerses
        });
      }
    }
  }

  return sections;
}

/**
 * Enhanced Synaxarium & Liturgical Data Service
 * Integrates live Coptic API (https://api.coptic.io/api) with robust fallback.
 */
export const fetchSynaxariumData = async (
  date: Date, 
  lang: Language = Language.ENGLISH
): Promise<ExtendedCopticDayData> => {
  const isAr = lang === Language.ARABIC;
  const year = date.getFullYear();
  const monthStr = (date.getMonth() + 1).toString().padStart(2, '0');
  const dayStr = date.getDate().toString().padStart(2, '0');
  const isoDate = `${year}-${monthStr}-${dayStr}`;
  const mmddKey = `${monthStr}-${dayStr}`;

  let majorFeasts: string[] = [];
  let commemorations: string[] = [];
  let copticDateLabel = isAr ? 'السنكسار القبطي' : 'Coptic Synaxarium';
  let copticDay: number | undefined;
  let copticMonth: number | undefined;
  let copticMonthString: string | undefined;
  let fastingInfo: FastingInfo | null = null;
  let seasonInfo: SeasonInfo | null = null;
  let celebrations: CelebrationItem[] = [];
  let synaxariumEntries: SynaxariumEntry[] = [];
  let katamerosSections: KatamerosSectionItem[] = [];
  let rawKatameros: KatamerosReadings | null = null;

  // 1. Fetch live API endpoints from https://api.coptic.io/api in parallel
  try {
    const [copticCalRes, synRes, celRes, fastRes, seasonRes, katamerosRes] = await Promise.all([
      fetchCopticDate(date, lang),
      fetchSynaxariumForDate(date, lang),
      fetchCelebrationsForDate(date, lang),
      fetchFastingForDate(date, lang),
      fetchSeasonForDate(date, lang),
      fetchKatamerosReadings(date, lang)
    ]);

    if (copticCalRes) {
      copticDateLabel = copticCalRes.dateString || copticDateLabel;
      copticDay = copticCalRes.day;
      copticMonth = copticCalRes.month;
      copticMonthString = copticCalRes.monthString;
    }

    if (synRes && Array.isArray(synRes) && synRes.length > 0) {
      synaxariumEntries = synRes.map(s => ({
        id: s.id,
        name: s.name,
        url: s.url,
        text: s.text || (isAr ? 'بركة صلواتهم وشفاعتهم تكون معنا. آمين.' : 'May their holy prayers and intercessions be with us. Amen.')
      }));
      commemorations.push(...synRes.map(s => s.name));
    }

    if (celRes && Array.isArray(celRes) && celRes.length > 0) {
      celebrations = celRes;
      celRes.forEach(c => {
        if (c.name && !majorFeasts.includes(c.name)) {
          majorFeasts.push(c.name);
        }
      });
    }

    fastingInfo = fastRes;
    seasonInfo = seasonRes;
    rawKatameros = katamerosRes;
    katamerosSections = parseKatamerosSections(katamerosRes, isAr);
  } catch (err) {
    console.warn('Live API fetch error in synaxariumService, using local fallback:', err);
  }

  // 2. Fallback / Merge with Local Fixed Record if live returned empty
  const dataSource = isAr ? COPTIC_FIXED_DATA_AR : COPTIC_FIXED_DATA;
  const entry = dataSource[mmddKey];

  if (entry) {
    if (!copticDateLabel || copticDateLabel === 'Coptic Synaxarium' || copticDateLabel === 'السنكسار القبطي') {
      copticDateLabel = entry.copticDate;
    }
    if (entry.events) {
      entry.events.forEach(e => {
        if (!majorFeasts.includes(e)) majorFeasts.push(e);
      });
    }
    if (entry.synaxarium && synaxariumEntries.length === 0) {
      synaxariumEntries = entry.synaxarium.map(s => ({
        name: s.title,
        text: s.htmlContent.replace(/<[^>]*>?/gm, '')
      }));
      commemorations.push(...entry.synaxarium.map(s => s.title));
    }
  }

  // 3. Moveable Feasts (Lent, Easter, Pentecost, etc.)
  const moveableFeastsMap = getMoveableFeasts(year);
  const moveableEvent = moveableFeastsMap.get(isoDate);
  if (moveableEvent) {
    const translatedEvent = isAr ? translateMoveableEvent(moveableEvent) : moveableEvent;
    if (!majorFeasts.includes(translatedEvent)) {
      majorFeasts.unshift(translatedEvent);
    }
  }

  // 4. Default fallback if empty
  if (majorFeasts.length === 0 && commemorations.length === 0) {
    commemorations.push(isAr ? 'تذكار مجمع القديسين وتذكارات الشهر' : 'Commemoration of the Assembly of Saints');
    if (synaxariumEntries.length === 0) {
      synaxariumEntries.push({
        name: isAr ? 'تذكار مجمع القديسين' : 'Commemoration of the Assembly of Saints',
        text: isAr ? 'بركة صلوات جميع القديسين والشهداء تكون معنا ولربنا المجد دائماً أبدياً آمين.' : 'May the prayers and intercessions of all the saints be with us. Amen.'
      });
    }
  }

  // Remove duplicate entries
  majorFeasts = Array.from(new Set(majorFeasts));
  commemorations = Array.from(new Set(commemorations));

  return {
    copticDate: copticDateLabel,
    copticDay,
    copticMonth,
    copticMonthString,
    events: [...majorFeasts, ...commemorations],
    majorFeasts,
    commemorations,
    celebrations,
    synaxarium: [],
    synaxariumEntries,
    katamerosSections,
    fastingInfo,
    seasonInfo,
    katameros: rawKatameros
  };
};

/**
 * Maps English moveable feast names to Arabic
 */
function translateMoveableEvent(event: string): string {
  const map: Record<string, string> = {
    "Great Feast of the Resurrection (Easter)": "عيد القيامة المجيد",
    "Bright Saturday": "سبت الفرح (أبو غلمسيس)",
    "Great Friday (Good Friday)": "الجمعة العظيمة",
    "Covenant Thursday": "خميس العهد",
    "Palm Sunday": "أحد الشعانين",
    "Lazarus Saturday": "سبت لعازر",
    "Jonah's Fast Begins": "بداية صوم يونان",
    "Great Lent Begins": "بداية الصوم الكبير",
    "Ascension Feast": "عيد الصعود المجيد",
    "Pentecost Feast": "عيد العنصرة (حلول الروح القدس)"
  };
  return map[event] || event;
}
