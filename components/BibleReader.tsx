
import React, { useState, useEffect, useMemo } from 'react';
import { useBible } from '../BibleProvider';
import { fetchChapter } from '../services/bibleService';
import { Verse, Language } from '../types';
import { BIBLE_BOOKS, THEMES } from '../constants';
import VerseCard from './VerseCard';
import { 
  ChevronLeft, ChevronRight, PanelLeftOpen, 
  Check, BookOpen, SlidersHorizontal, Sparkles 
} from 'lucide-react';

const BibleReader: React.FC = () => {
  const { 
    selectedBook, selectedChapter, setSelectedChapter, 
    language, theme, t, completedChapters, toggleChapterComplete,
    isSidebarOpen, toggleSidebar
  } = useBible();
  
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [showControls, setShowControls] = useState(false);
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  const book = BIBLE_BOOKS.find(b => b.id === selectedBook) || BIBLE_BOOKS[0];
  const chapterId = `${selectedBook}-${selectedChapter}`;
  const isFinished = completedChapters.includes(chapterId);

  // Calculate progress based on completed chapters in this book
  const progress = useMemo(() => {
    const completedInThisBook = completedChapters.filter(id => id.startsWith(`${selectedBook}-`)).length;
    return Math.round((completedInThisBook / book.chapters) * 100);
  }, [completedChapters, selectedBook, book.chapters]);

  useEffect(() => {
    const loadChapter = async () => {
      setLoading(true);
      try {
        const data = await fetchChapter(selectedBook, selectedChapter, language);
        setVerses(data);
      } catch (err) {
        console.error("Failed to load chapter", err);
        setVerses([]);
      } finally {
        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    loadChapter();
  }, [selectedBook, selectedChapter, language]);

  const handleNext = () => {
    if (selectedChapter < book.chapters) setSelectedChapter(selectedChapter + 1);
  };

  const handlePrev = () => {
    if (selectedChapter > 1) setSelectedChapter(selectedChapter - 1);
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'normal': return 'text-base sm:text-lg leading-[1.8]';
      case 'large': return 'text-lg sm:text-xl leading-[2]';
      case 'xlarge': return 'text-xl sm:text-2xl leading-[2.2]';
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`flex flex-col min-h-screen ${isRtl ? 'font-arabic' : ''}`}>
      {/* Whole Sticky Apple Header Bar (Always pinned on top during reading) */}
      <header className={`sticky top-0 z-30 border-b ${styles.secondary} ${styles.border} backdrop-blur-2xl bg-white/85 dark:bg-black/85 shadow-[0_4px_25px_rgba(0,0,0,0.06)] transition-colors`}>
        {/* Top Controls Row */}
        <div className="p-3 sm:p-4 flex items-center justify-between gap-3 border-b border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
            {/* Sidebar Toggle Button (Integrated directly, never overlaps) */}
            {!isSidebarOpen && (
              <button
                onClick={toggleSidebar}
                title={t('showSidebar')}
                className={`p-2 px-3 rounded-2xl border ${styles.border} ${styles.text} hover:bg-amber-500/15 hover:border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold shrink-0 shadow-xs group`}
              >
                <PanelLeftOpen className={`w-4 h-4 text-amber-500 ${isRtl ? 'rotate-180' : ''}`} />
                <span className="hidden sm:inline tracking-tight">{t('showSidebar')}</span>
              </button>
            )}

            {/* Previous Chapter */}
            <button 
              onClick={handlePrev} 
              disabled={selectedChapter <= 1}
              title={isRtl ? 'الأصحاح السابق' : 'Previous Chapter'}
              className={`p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-20 border ${styles.border} ${styles.text} shrink-0 transition-all`}
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            
            {/* Book Name & Chapter Title in Luxury Display Typography */}
            <div className="truncate px-1.5 flex items-baseline gap-2">
              <h2 className={`font-bold ${styles.text} text-base sm:text-lg md:text-xl font-coptic tracking-tight truncate`}>
                {isRtl ? book.nameAr : book.nameEn}
              </h2>
              <span className="text-amber-500 font-mono text-sm sm:text-base font-bold">
                {selectedChapter}
              </span>
            </div>

            {/* Next Chapter */}
            <button 
              onClick={handleNext} 
              disabled={selectedChapter >= book.chapters}
              title={isRtl ? 'الأصحاح التالي' : 'Next Chapter'}
              className={`p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-20 border ${styles.border} ${styles.text} shrink-0 transition-all`}
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Right Tools: Font Size Toggle & Complete Button */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Apple Segmented Font Size Picker */}
            <div className="hidden md:flex p-0.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
              <button 
                onClick={() => setFontSize('normal')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'normal' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
                title="Standard Font Size"
              >
                A
              </button>
              <button 
                onClick={() => setFontSize('large')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'large' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
                title="Large Font Size"
              >
                A+
              </button>
              <button 
                onClick={() => setFontSize('xlarge')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${fontSize === 'xlarge' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
                title="Extra Large Font Size"
              >
                A++
              </button>
            </div>

            {/* Finish Chapter Toggle */}
            <button 
              onClick={() => toggleChapterComplete(chapterId)}
              className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-sm ${
                isFinished 
                  ? 'bg-emerald-600 text-white shadow-emerald-600/20 hover:bg-emerald-500' 
                  : `${styles.accent} ${styles.text} border ${styles.border} hover:border-amber-500/50`
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${isFinished ? 'text-white' : 'opacity-60'}`} />
              <span>{isFinished ? t('finishReading') : t('markFinished')}</span>
            </button>
          </div>
        </div>

        {/* Radiant Book Reading Progress Bar (Seamlessly part of the sticky header) */}
        <div className="px-4 sm:px-6 py-2.5 backdrop-blur-md">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-1">
              <span className={`${styles.muted} text-[10px] font-bold uppercase tracking-widest opacity-70`}>
                {isRtl ? book.nameAr : book.nameEn} • {book.chapters} {isRtl ? 'أصحاح' : 'Chapters'}
              </span>
              <span className={`text-[11px] font-mono font-bold text-amber-500`}>
                {progress}% {t('finishReading')}
              </span>
            </div>
            <div className="w-full bg-black/5 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Verses Reading Canvas */}
      <main className="flex-1 p-4 sm:p-8 md:p-12 max-w-3xl mx-auto w-full">
        {loading ? (
          <div className="py-28 flex flex-col items-center justify-center space-y-4">
            <div className="h-9 w-9 border-3 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
            <p className={`${styles.muted} text-xs font-semibold uppercase tracking-widest animate-pulse`}>
              {t('loading')}
            </p>
          </div>
        ) : verses.length === 0 ? (
          <div className="text-center py-28 space-y-3">
            <BookOpen className="w-10 h-10 mx-auto text-amber-500/40" />
            <p className={styles.muted}>No verses found for this chapter.</p>
          </div>
        ) : (
          <div className="space-y-4 md:space-y-6">
            {/* Elegant Chapter Hero Title in Body */}
            <div className="text-center py-6 mb-4 border-b border-black/5 dark:border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500/80 mb-1 block">
                {isRtl ? 'الكتاب المقدس' : 'The Holy Bible'}
              </span>
              <h1 className={`text-2xl sm:text-3xl font-coptic font-bold ${styles.text}`}>
                {isRtl ? book.nameAr : book.nameEn}
              </h1>
              <p className={`text-sm ${styles.muted} opacity-70 mt-1`}>
                {isRtl ? `الأصحاح ${selectedChapter}` : `Chapter ${selectedChapter}`}
              </p>
            </div>

            {/* Verses List */}
            {verses.map(verse => (
              <VerseCard 
                key={`${verse.book_id}-${verse.chapter}-${verse.verse}`} 
                verse={verse}
                fontSizeClass={getFontSizeClass()} 
              />
            ))}
          </div>
        )}

        {/* Bottom Apple Pagination Controls */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-black/5 dark:border-white/5 gap-4">
          <button
            onClick={handlePrev}
            disabled={selectedChapter <= 1}
            className={`px-5 py-2.5 rounded-2xl border ${styles.border} ${styles.text} font-semibold text-xs disabled:opacity-20 hover:bg-black/5 dark:hover:bg-white/5 transition-all flex items-center gap-2`}
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{t('prevChapter')}</span>
          </button>
          
          <span className={`text-xs font-mono font-bold ${styles.muted}`}>
            {selectedChapter} / {book.chapters}
          </span>

          <button
            onClick={handleNext}
            disabled={selectedChapter >= book.chapters}
            className={`px-5 py-2.5 rounded-2xl ${styles.pillActive} text-xs font-semibold disabled:opacity-20 transition-all flex items-center gap-2`}
          >
            <span>{t('nextChapter')}</span>
            {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </main>
    </div>
  );
};

export default BibleReader;
