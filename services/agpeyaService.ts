
import { AgpeyaHour, AgpeyaSection, AgpeyaPsalmDetail } from '../data/agpeyaData';
import { Language } from '../types';
import { 
  fetchAgpeyaHourDetail, 
  fetchAgpeyaMidnightWatch, 
  fetchCurrentPrayerHour, 
  fetchAgpeyaHoursList,
  AgpeyaHourDetail,
  AgpeyaWatch
} from './copticApiService';

/**
 * Maps hour IDs to API slugs
 */
export const HOUR_SLUG_MAP: Record<string, string> = {
  'Prime': 'prime',
  'Terce': 'terce',
  'Sext': 'sext',
  'None': 'none',
  'Vespers': 'vespers',
  'Compline': 'compline',
  'Midnight': 'midnight'
};

export const SLUG_TO_HOUR_ID: Record<string, string> = {
  'prime': 'Prime',
  'terce': 'Terce',
  'sext': 'Sext',
  'none': 'None',
  'vespers': 'Vespers',
  'compline': 'Compline',
  'midnight': 'Midnight'
};

/**
 * Convert API raw content array or string to clean formatted text string
 */
function formatContent(content: any): string {
  if (!content) return '';
  if (Array.isArray(content)) {
    return content.filter(Boolean).join('\n\n');
  }
  if (typeof content === 'string') {
    return content;
  }
  return '';
}

/**
 * Translates Gospel references (e.g., "John 1:1-17", "Luke 4:38-41", "Matthew 5:1-16") to Arabic
 */
function formatGospelReferenceAr(ref?: string): string {
  if (!ref) return 'الإنجيل المقدس';
  
  let translated = ref;
  translated = translated
    .replace(/Saint\s+/i, '')
    .replace(/St\.\s+/i, '')
    .replace(/John/i, 'يوحنا')
    .replace(/Matthew/i, 'متى')
    .replace(/Luke/i, 'لوقا')
    .replace(/Mark/i, 'مرقس');

  return translated;
}

/**
 * Extract structured Psalms with individual details and verses
 */
function formatPsalmsStructured(psalmsEn?: any[], psalmsAr?: any[]): { 
  textEn: string; 
  textAr: string; 
  psalmNumbers: number[];
  psalmsList: AgpeyaPsalmDetail[];
} {
  const pEnList = psalmsEn || [];
  const pArList = psalmsAr || [];
  const count = Math.max(pEnList.length, pArList.length);
  
  const psalmsList: AgpeyaPsalmDetail[] = [];
  const psalmNumbers: number[] = [];
  const fullTextPartsEn: string[] = [];
  const fullTextPartsAr: string[] = [];

  for (let i = 0; i < count; i++) {
    const pEn = pEnList[i] || {};
    const pAr = pArList[i] || {};

    const rawRef = pEn.reference || pEn.title || pAr.reference || pAr.title || `Psalm ${i + 1}`;
    const numMatch = (rawRef + ' ' + (pAr.reference || '')).match(/\d+/);
    const num = numMatch ? parseInt(numMatch[0], 10) : i + 1;
    psalmNumbers.push(num);

    const refEn = pEn.reference || pEn.title || `Psalm ${num}`;
    const refAr = pAr.reference || pAr.title || `مزمور ${num}`;
    const titleEn = pEn.title || pEn.reference || `Psalm ${num}`;
    const titleAr = pAr.title || pAr.reference || `المزمور ${num}`;

    const textEn = (pEn.verses || []).map((v: any) => `(${v.num || ''}) ${v.text || ''}`).join(' ') || (typeof pEn.text === 'string' ? pEn.text : '');
    const textAr = (pAr.verses || []).map((v: any) => `(${v.num || ''}) ${v.text || ''}`).join(' ') || (typeof pAr.text === 'string' ? pAr.text : '');

    fullTextPartsEn.push(`--- ${titleEn} ---\n${textEn}`);
    fullTextPartsAr.push(`--- ${titleAr} ---\n${textAr}`);

    psalmsList.push({
      id: `psalm-${num}-${i}`,
      num,
      referenceEn: refEn,
      referenceAr: refAr,
      titleEn,
      titleAr,
      textEn,
      textAr,
      versesEn: pEn.verses,
      versesAr: pAr.verses
    });
  }

  return {
    textEn: fullTextPartsEn.join('\n\n'),
    textAr: fullTextPartsAr.join('\n\n'),
    psalmNumbers,
    psalmsList
  };
}

/**
 * Fetch and construct complete, fully localized Agpeya hour sections from live API
 */
export const fetchAgpeyaHourFromApi = async (
  hourId: string, 
  selectedWatch: number = 0,
  _lang?: Language
): Promise<AgpeyaSection[] | null> => {
  const slug = HOUR_SLUG_MAP[hourId] || hourId.toLowerCase();

  try {
    const [en, ar] = await Promise.all([
      fetchAgpeyaHourDetail(slug, Language.ENGLISH),
      fetchAgpeyaHourDetail(slug, Language.ARABIC)
    ]);

    if (!en && !ar) return null;

    const sections: AgpeyaSection[] = [];

    // 1. Opening Prayer
    if (en.opening || ar.opening) {
      sections.push({
        titleEn: en.opening?.title || 'The Introduction to Every Hour',
        titleAr: ar.opening?.title || 'مقدمة كل ساعة',
        contentEn: formatContent(en.opening?.content),
        contentAr: formatContent(ar.opening?.content)
      });
    }

    // 2. Hour Intro
    if (en.hourIntro || ar.hourIntro) {
      sections.push({
        titleEn: en.hourIntro?.title || `Introduction to ${en.name || hourId}`,
        titleAr: ar.hourIntro?.title || `مقدمة ${ar.name || hourId}`,
        contentEn: formatContent(en.hourIntro?.content),
        contentAr: formatContent(ar.hourIntro?.content)
      });
    }

    // 3. Come Let Us Worship
    if (en.comeLetUsWorship || ar.comeLetUsWorship) {
      sections.push({
        titleEn: en.comeLetUsWorship?.title || 'Come Let Us Worship',
        titleAr: ar.comeLetUsWorship?.title || 'هلم نسجد',
        contentEn: formatContent(en.comeLetUsWorship?.content),
        contentAr: formatContent(ar.comeLetUsWorship?.content)
      });
    }

    // 4. Thanksgiving Prayer
    if (en.thanksgiving || ar.thanksgiving) {
      sections.push({
        titleEn: en.thanksgiving?.title || 'The Prayer of Thanksgiving',
        titleAr: ar.thanksgiving?.title || 'صلاة الشكر',
        contentEn: formatContent(en.thanksgiving?.content),
        contentAr: formatContent(ar.thanksgiving?.content)
      });
    }

    // 5. Psalm 50 (Introductory Psalm)
    if (en.introductoryPsalm || ar.introductoryPsalm) {
      const p50En = (en.introductoryPsalm?.verses || []).map(v => `(${v.num}) ${v.text}`).join(' ');
      const p50Ar = (ar.introductoryPsalm?.verses || []).map(v => `(${v.num}) ${v.text}`).join(' ');
      sections.push({
        titleEn: en.introductoryPsalm?.title || 'Psalm 50 (Have Mercy on Me)',
        titleAr: ar.introductoryPsalm?.title || 'مزمور ٥٠ (ارحمني يا الله)',
        contentEn: p50En,
        contentAr: p50Ar,
        psalms: [50]
      });
    }

    // Handle Midnight Watches vs Standard Hours
    if (slug === 'midnight') {
      const watchesEn = en.watches || [];
      const watchesAr = ar.watches || [];

      // Determine which watch to render: 0 = all watches, 1 = 1st, 2 = 2nd, 3 = 3rd
      const watchIndices = selectedWatch > 0 ? [selectedWatch - 1] : [0, 1, 2];

      watchIndices.forEach((wIdx) => {
        const wEn = watchesEn[wIdx];
        const wAr = watchesAr[wIdx];
        if (!wEn && !wAr) return;

        const watchNum = wIdx + 1;
        const watchNameEn = wEn?.name || `Watch ${watchNum}`;
        const watchNameAr = wAr?.name || `الخدمة ${watchNum === 1 ? 'الأولى' : watchNum === 2 ? 'الثانية' : 'الثالثة'}`;
        const watchThemeEn = wEn?.theme ? ` (${wEn.theme})` : '';
        const watchThemeAr = wAr?.theme ? ` (${wAr.theme})` : '';

        // Watch Psalms
        const wPsalmsData = formatPsalmsStructured(wEn?.psalms, wAr?.psalms);
        if (wPsalmsData.psalmsList.length > 0) {
          sections.push({
            titleEn: `${watchNameEn}${watchThemeEn} - Psalms`,
            titleAr: `${watchNameAr}${watchThemeAr} - المزامير`,
            contentEn: `${wEn?.psalmsIntro || ''}\n\n${wPsalmsData.textEn}`,
            contentAr: `${wAr?.psalmsIntro || ''}\n\n${wPsalmsData.textAr}`,
            psalms: wPsalmsData.psalmNumbers,
            psalmsList: wPsalmsData.psalmsList
          });
        }

        // Watch Gospel
        if (wEn?.gospel || wAr?.gospel) {
          const gVersesEn = (wEn?.gospel?.verses || []).map(v => v.text).join(' ');
          const gVersesAr = (wAr?.gospel?.verses || []).map(v => v.text).join(' ');
          const gRefEn = wEn?.gospel?.reference || wAr?.gospel?.reference || '';
          const gRefAr = formatGospelReferenceAr(wAr?.gospel?.reference || wEn?.gospel?.reference || '');

          sections.push({
            titleEn: `${watchNameEn} - Holy Gospel (${gRefEn})`,
            titleAr: `${watchNameAr} - الإنجيل المقدس (${gRefAr})`,
            contentEn: gVersesEn,
            contentAr: gVersesAr
          });
        }

        // Watch Litanies
        if (wEn?.litanies || wAr?.litanies) {
          sections.push({
            titleEn: `${watchNameEn} - Litanies`,
            titleAr: `${watchNameAr} - قطع وأدعية`,
            contentEn: formatContent(wEn?.litanies?.content),
            contentAr: formatContent(wAr?.litanies?.content)
          });
        }

        // Watch Closing
        if (wEn?.closing || wAr?.closing) {
          sections.push({
            titleEn: `${watchNameEn} - Concluding Prayer`,
            titleAr: `${watchNameAr} - ختام الخدمة`,
            contentEn: formatContent(wEn?.closing?.content),
            contentAr: formatContent(wAr?.closing?.content)
          });
        }
      });
    } else {
      // 6. Canonical Psalms for Standard Hours
      const psalmsData = formatPsalmsStructured(en.psalms, ar.psalms);
      if (psalmsData.psalmsList.length > 0) {
        sections.push({
          titleEn: 'The Psalms',
          titleAr: 'المزامير',
          contentEn: psalmsData.textEn,
          contentAr: psalmsData.textAr,
          psalms: psalmsData.psalmNumbers,
          psalmsList: psalmsData.psalmsList
        });
      }

      // 7. Holy Gospel
      if (en.gospel || ar.gospel) {
        const gEn = (en.gospel?.verses || []).map(v => v.text).join(' ');
        const gAr = (ar.gospel?.verses || []).map(v => v.text).join(' ');
        const gRefEn = en.gospel?.reference || ar.gospel?.reference || '';
        const gRefAr = formatGospelReferenceAr(ar.gospel?.reference || en.gospel?.reference || '');

        sections.push({
          titleEn: `The Holy Gospel (${gRefEn})`,
          titleAr: `الإنجيل المقدس (${gRefAr})`,
          contentEn: gEn,
          contentAr: gAr
        });
      }

      // 8. Litanies
      if (en.litanies || ar.litanies) {
        sections.push({
          titleEn: en.litanies?.title || 'The Litanies',
          titleAr: ar.litanies?.title || 'القطع (التحاليل والطلبات)',
          contentEn: formatContent(en.litanies?.content),
          contentAr: formatContent(ar.litanies?.content)
        });
      }
    }

    // 9. Kyrie Eleison (41 Times)
    sections.push({
      titleEn: 'Kyrie Eleison (41 Times)',
      titleAr: 'كيرياليصون - يا رب ارحم (٤١ مرة)',
      contentEn: 'Lord have mercy. Lord have mercy. Lord have mercy. (Pray 41 times)',
      contentAr: 'يا رب ارحم. يا رب ارحم. يا رب ارحم. (تُتلى ٤١ مرة)'
    });

    // 10. Holy, Holy, Holy / Lord's Prayer
    if (en.lordsPrayer || ar.lordsPrayer) {
      sections.push({
        titleEn: en.lordsPrayer?.title || "The Lord's Prayer",
        titleAr: ar.lordsPrayer?.title || 'الصلاة الربانية',
        contentEn: formatContent(en.lordsPrayer?.content),
        contentAr: formatContent(ar.lordsPrayer?.content)
      });
    }

    // 11. Concluding Prayer / Absolution
    if (en.closing || ar.closing) {
      sections.push({
        titleEn: en.closing?.title || 'Conclusion and Absolution',
        titleAr: ar.closing?.title || 'التحليل والختام',
        contentEn: formatContent(en.closing?.content),
        contentAr: formatContent(ar.closing?.content)
      });
    }

    return sections.length > 0 ? sections : null;
  } catch (err) {
    console.error(`AgpeyaService: Failed to fetch ${hourId}:`, err);
    return null;
  }
};

/**
 * Determine Current Active Canonical Prayer Hour based on local time
 */
export const getCurrentCanonicalHourId = (): string => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 9) return 'Prime';
  if (hour >= 9 && hour < 12) return 'Terce';
  if (hour >= 12 && hour < 15) return 'Sext';
  if (hour >= 15 && hour < 18) return 'None';
  if (hour >= 18 && hour < 21) return 'Vespers';
  if (hour >= 21 || hour === 0) return 'Compline';
  return 'Midnight';
};

export const fetchFullAgpeyaHour = fetchAgpeyaHourFromApi;
