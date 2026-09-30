
import { Language, Verse } from '../types';
import { BIBLE_BOOKS } from '../constants';
import { BIBLE_OFFLINE_DATA } from '../data/bibleContent';

/**
 * Service to fetch Bible verses. 
 * Prioritizes local offline data from BIBLE_OFFLINE_DATA.
 * Fallback to external APIs if not found locally.
 */

export const fetchChapter = async (bookId: string, chapter: number, lang: Language): Promise<Verse[]> => {
  const book = BIBLE_BOOKS.find(b => b.id === bookId);
  const langKey = lang === Language.ENGLISH ? 'en' : 'ar';

  // 1. Check Offline Data First
  const localBook = BIBLE_OFFLINE_DATA[langKey]?.[bookId];
  const localChapter = localBook?.[chapter];

  if (localChapter) {
    console.debug(`BibleService: Serving ${bookId} ${chapter} from offline storage.`);
    return localChapter.map((text, index) => ({
      book_id: bookId,
      book_name: book ? (lang === Language.ENGLISH ? book.nameEn : book.nameAr) : bookId,
      chapter: chapter,
      verse: index + 1,
      text: text
    }));
  }

  // 2. Network Fallback
  if (lang === Language.ENGLISH) {
    try {
      const searchName = book ? book.nameEn : bookId;
      const response = await fetch(`https://bible-api.com/${encodeURIComponent(searchName)}+${chapter}`);
      
      if (!response.ok) throw new Error(`English API error: ${response.status}`);
      
      const data = await response.json();
      return data.verses.map((v: any) => ({
        book_id: bookId,
        book_name: book ? book.nameEn : (data.reference ? data.reference.split(' ')[0] : bookId),
        chapter: chapter,
        verse: v.verse,
        text: v.text.trim()
      }));
    } catch (err) {
      console.error("Error fetching English Bible:", err);
      return [];
    }
  } else {
    // Arabic network fetch
    const bollsId = book ? book.bollsId : 1;
    try {
      const response = await fetch(`https://bolls.life/get-chapter/SVD/${bollsId}/${chapter}/`);
      
      if (!response.ok) {
        const altResponse = await fetch(`https://bolls.life/get-chapter/ARVD/${bollsId}/${chapter}/`);
        if (!altResponse.ok) throw new Error("Arabic Bible API failed");
        const altData = await altResponse.json();
        return altData.map((v: any) => ({
          book_id: bookId,
          book_name: book ? book.nameAr : bookId,
          chapter: chapter,
          verse: v.verse || v.pk,
          text: v.text.trim()
        }));
      }

      const data = await response.json();
      return data.map((v: any) => ({
        book_id: bookId,
        book_name: book ? book.nameAr : bookId,
        chapter: chapter,
        verse: v.verse || v.pk,
        text: v.text.trim()
      }));
    } catch (err) {
      console.warn("Arabic API failed.", err);
      return [];
    }
  }
};

export const getRandomVerse = async (lang: Language): Promise<Verse> => {
  // Use a local book if possible for speed
  const bookId = 'JHN';
  const verses = await fetchChapter(bookId, 1, lang);
  
  if (verses.length > 0) {
    return verses[Math.floor(Math.random() * verses.length)];
  }

  return {
    book_id: 'JHN',
    book_name: lang === Language.ENGLISH ? 'John' : 'يوحنا',
    chapter: 3,
    verse: 16,
    text: lang === Language.ENGLISH 
      ? "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life."
      : "لأَنَّهُ هكَذَا أَحَبَّ اللهُ الْعَالَمَ حَتَّى بَذَلَ ابْنَهُ الْوَحِيدَ، لِكَيْ لاَ يَهْلِكَ كُلُّ مَنْ يُؤْمِنُ بِهِ، بَلْ تَكُونُ لَهُ الْحَيَاةُ الأَبَدِيَّةُ."
  };
};
