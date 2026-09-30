
import React, { useState, useEffect } from 'react';
import { useBible } from '../BibleProvider';
import { Language } from '../types';
import { THEMES } from '../constants';
import { fetchSynaxariumData, ExtendedCopticDayData } from '../services/synaxariumService';
import { 
  Calendar as CalendarIcon, BookOpen, ChevronLeft, ChevronRight, 
  Search, Sparkles, Flame, ExternalLink, Sun, Church
} from 'lucide-react';

const Synaxarium: React.FC = () => {
  const { language, theme, t, setSelectedBook, setSelectedChapter } = useBible();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [data, setData] = useState<ExtendedCopticDayData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'synaxarium' | 'katameros'>('synaxarium');
  const [expandedReading, setExpandedReading] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      const result = await fetchSynaxariumData(selectedDate, language);
      if (isMounted) {
        setData(result);
        setLoading(false);
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, [selectedDate, language]);

  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const renderCalendar = () => {
    const month = viewDate.getMonth();
    const year = viewDate.getFullYear();
    const totalDays = daysInMonth(month, year);
    const startDay = firstDayOfMonth(month, year);
    const days = [];

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-8 w-8 md:h-9 md:w-9" />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const isSelected = 
        selectedDate.getDate() === d && 
        selectedDate.getMonth() === month && 
        selectedDate.getFullYear() === year;

      const isToday = 
        new Date().getDate() === d &&
        new Date().getMonth() === month &&
        new Date().getFullYear() === year;

      days.push(
        <button
          key={d}
          onClick={() => setSelectedDate(new Date(year, month, d))}
          className={`h-8 w-8 md:h-9 md:w-9 flex items-center justify-center rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 ${
            isSelected 
              ? 'bg-amber-500 text-neutral-950 font-bold shadow-md shadow-amber-500/25 scale-105' 
              : isToday 
                ? `border border-amber-500 text-amber-500 font-bold hover:bg-amber-500/20`
                : `hover:bg-black/5 dark:hover:bg-white/5 ${styles.text}`
          }`}
        >
          {d}
        </button>
      );
    }

    return days;
  };

  const monthNamesEn = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const monthNamesAr = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];

  const dayNamesEn = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const dayNamesAr = ["أحد", "اثن", "ثلا", "أرب", "خمي", "جمع", "سبت"];

  // Filter synaxarium entries
  const filteredEntries = data?.synaxariumEntries?.filter(entry => 
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (entry.text && entry.text.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || [];

  const handleBibleNavigation = (bookId: string, chapter: number) => {
    setSelectedBook(bookId);
    setSelectedChapter(chapter);
  };

  return (
    <div className={`p-4 sm:p-8 md:p-12 max-w-6xl mx-auto w-full min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      
      {/* Top Header & Season / Fasting Badges */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-black/5 dark:border-white/5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-neutral-950 shadow-md shadow-amber-500/20">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${styles.text} tracking-tight font-coptic`}>
                {t('synaxarium')}
              </h2>
              <p className={`text-xs sm:text-sm ${styles.muted} font-sans`}>
                {isRtl ? 'التقويم القبطي، قراءات القطمارس اليومية وتذكارات الأعياد والسنكسار' : 'Liturgical Calendar, Katameros Scripture Readings, Feasts & Synaxarium'}
              </p>
            </div>
          </div>
        </div>

        {/* Live Badges (Fasting & Season from https://api.coptic.io/api) */}
        <div className="flex flex-wrap items-center gap-2">
          {data?.fastingInfo?.isFasting ? (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold shadow-xs">
              <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>{isRtl ? `صوم: ${data.fastingInfo.description || 'صوم مقدس'}` : `Fast: ${data.fastingInfo.description || 'Fasting Day'}`}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 text-xs font-bold shadow-xs">
              <span>🕊️</span>
              <span>{isRtl ? 'يوم فطار' : 'Non-Fasting Day'}</span>
            </div>
          )}

          {data?.seasonInfo?.season && (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{data.seasonInfo.season}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Main Content Area (Apple News / Editorial Style) */}
        <div className={`flex-1 p-6 sm:p-8 rounded-3xl border ${styles.border} ${styles.secondary} shadow-[0_4px_30px_rgba(0,0,0,0.03)] backdrop-blur-xl min-h-[550px] w-full transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
          
          {/* Header Date & Segmented Tabs */}
          <div className="border-b border-black/5 dark:border-white/5 pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className={`text-xl sm:text-2xl font-bold ${styles.text} font-coptic`}>
                  {selectedDate.toLocaleDateString(language === Language.ARABIC ? 'ar-EG' : 'en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </h3>
                <p className="text-amber-500 font-bold text-lg sm:text-xl mt-0.5 font-coptic">
                  {data?.copticDate}
                </p>
              </div>

              {/* View Switcher Tabs (Apple Segmented Picker) */}
              <div className="flex p-1 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('synaxarium')}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'synaxarium' 
                      ? `${styles.pillActive} shadow-sm` 
                      : `${styles.muted} hover:${styles.text}`
                  }`}
                >
                  ⛪ {t('synaxariumTab')}
                </button>
                <button
                  onClick={() => setActiveTab('katameros')}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    activeTab === 'katameros' 
                      ? `${styles.pillActive} shadow-sm` 
                      : `${styles.muted} hover:${styles.text}`
                  }`}
                >
                  📖 {t('katamerosTab')}
                </button>
              </div>
            </div>

            {/* Feasts & Celebrations Highlights Bar */}
            {data?.celebrations && data.celebrations.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-black/5 dark:border-white/5">
                {data.celebrations.map((c, i) => (
                  <span 
                    key={i}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      c.type === 'fast' 
                        ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                        : 'bg-gradient-to-r from-amber-500/20 to-amber-300/20 text-amber-500 border border-amber-500/30'
                    }`}
                  >
                    <Church className="w-3 h-3" />
                    <span>{c.name}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center space-y-4">
              <div className="h-9 w-9 border-3 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
              <p className={`${styles.muted} text-xs font-bold uppercase tracking-widest animate-pulse`}>
                {language === Language.ARABIC ? 'جارٍ تحميل السنكسار وقراءات القطمارس...' : 'Loading Synaxarium & Katameros Readings...'}
              </p>
            </div>
          ) : (
            <div>
              {/* TAB 1: Synaxarium & Feasts */}
              {activeTab === 'synaxarium' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Search Bar */}
                  <div className="relative">
                    <Search className={`w-4 h-4 absolute ${isRtl ? 'right-4' : 'left-4'} top-3.5 text-slate-400 opacity-60`} />
                    <input
                      type="text"
                      placeholder={isRtl ? 'بحث في التذكارات وسير القديسين...' : 'Filter saint commemorations...'}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'} py-3 rounded-2xl border ${styles.border} ${styles.secondary} ${styles.text} text-sm focus:ring-2 focus:ring-amber-500/40 outline-none transition-all placeholder:opacity-40`}
                    />
                  </div>

                  {/* Major Feasts Summary if any */}
                  {data?.majorFeasts && data.majorFeasts.length > 0 && (
                    <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 block">
                        {isRtl ? 'أعياد وتذكارات اليوم' : "Today's Liturgical Feasts & Commemorations"}
                      </span>
                      <ul className="space-y-1">
                        {data.majorFeasts.map((feast, idx) => (
                          <li key={idx} className={`font-bold ${styles.text} text-sm sm:text-base flex items-center gap-2`}>
                            <span className="text-amber-500">✦</span>
                            <span>{feast}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Synaxarium Entries list */}
                  {filteredEntries.length === 0 ? (
                    <div className="text-center py-16">
                      <p className={styles.muted}>
                        {isRtl ? 'لا توجد تذكارات مسجلة لهذا اليوم أو البحث' : 'No synaxarium entries found for this query.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {filteredEntries.map((story, index) => (
                        <article 
                          key={index}
                          className={`p-6 sm:p-8 rounded-3xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 hover:border-amber-500/30 transition-all`}
                        >
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-start gap-4">
                              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                                {index + 1}
                              </div>
                              <div>
                                <h4 className={`text-lg sm:text-xl font-bold ${styles.text} font-coptic tracking-tight`}>
                                  {story.name}
                                </h4>
                              </div>
                            </div>

                            {story.url && (
                              <a
                                href={story.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-amber-500/20 text-amber-500 transition-colors shrink-0"
                                title="Open full story in Coptic Synaxarium"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          {story.text && (
                            <div className={`text-sm sm:text-base ${styles.text} opacity-90 leading-relaxed whitespace-pre-line text-justify font-editorial`}>
                              {story.text}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Katameros Daily Scripture Readings */}
              {activeTab === 'katameros' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between pb-2">
                    <h4 className={`text-sm font-bold uppercase tracking-widest text-amber-500`}>
                      {isRtl ? 'قراءات القطمارس اليومية الكاملة' : 'Daily Katameros Scripture Readings'}
                    </h4>
                  </div>

                  {(!data?.katamerosSections || data.katamerosSections.length === 0) ? (
                    <div className="text-center py-16">
                      <p className={styles.muted}>
                        {isRtl ? 'لا توجد قراءات قطمارس مسجلة لهذا اليوم' : 'No Katameros readings available for this date.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {data.katamerosSections.map((reading, index) => {
                        const isExpanded = expandedReading === `${reading.sectionKey}-${index}`;

                        return (
                          <div 
                            key={index}
                            className={`rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 overflow-hidden transition-all`}
                          >
                            <button
                              onClick={() => setExpandedReading(isExpanded ? null : `${reading.sectionKey}-${index}`)}
                              className="w-full p-4 px-6 flex items-center justify-between hover:bg-amber-500/10 transition-colors text-left"
                            >
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 block mb-0.5">
                                  {reading.sectionTitle}
                                </span>
                                <h5 className={`font-bold ${styles.text} text-base font-coptic`}>
                                  {reading.reference}
                                </h5>
                              </div>

                              <span className={`text-sm text-amber-500 font-bold transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                                ▼
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="p-6 pt-2 border-t border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 space-y-4 animate-in fade-in duration-200">
                                <div className={`text-sm sm:text-base ${styles.text} leading-relaxed whitespace-pre-line text-justify font-editorial`}>
                                  {reading.verses && reading.verses.length > 0 ? (
                                    <div className="space-y-2">
                                      {reading.verses.map((v, vIdx) => (
                                        <p key={vIdx} className="inline mr-1">
                                          <sup className="text-amber-500 font-mono font-bold mx-1 text-xs">({v.num})</sup>
                                          <span>{v.text} </span>
                                        </p>
                                      ))}
                                    </div>
                                  ) : (
                                    <p>{reading.text}</p>
                                  )}
                                </div>

                                {reading.bookId && reading.chapterNum && (
                                  <div className="pt-2 flex justify-end">
                                    <button
                                      onClick={() => handleBibleNavigation(reading.bookId!, reading.chapterNum!)}
                                      className="p-2 px-4 rounded-xl text-xs font-semibold bg-amber-500 text-neutral-950 hover:brightness-110 transition-all flex items-center gap-1.5 shadow-sm"
                                    >
                                      <BookOpen className="w-3.5 h-3.5" />
                                      <span>{t('openInBible')} ({reading.reference})</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Apple Calendar Side Widget */}
        <div className={`w-full lg:w-80 p-6 rounded-3xl border ${styles.border} ${styles.secondary} shadow-[0_4px_30px_rgba(0,0,0,0.03)] backdrop-blur-xl shrink-0 space-y-6`}>
          <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
            <h4 className={`text-sm font-bold uppercase tracking-widest ${styles.muted} opacity-80`}>
              {language === Language.ARABIC ? 'التقويم' : 'Calendar'}
            </h4>
            <button
              onClick={() => { setSelectedDate(new Date()); setViewDate(new Date()); }}
              className="text-xs font-bold text-amber-500 hover:underline"
            >
              {language === Language.ARABIC ? 'اليوم' : 'Today'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <h5 className={`font-bold ${styles.text} text-sm font-coptic`}>
              {language === Language.ARABIC ? monthNamesAr[viewDate.getMonth()] : monthNamesEn[viewDate.getMonth()]} {viewDate.getFullYear()}
            </h5>
            <div className="flex gap-1">
              <button 
                onClick={handlePrevMonth}
                className={`p-1.5 rounded-xl border ${styles.border} ${styles.text} hover:bg-black/5 dark:hover:bg-white/5 transition-colors`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextMonth}
                className={`p-1.5 rounded-xl border ${styles.border} ${styles.text} hover:bg-black/5 dark:hover:bg-white/5 transition-colors`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Day name headers */}
          <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] opacity-40 font-bold">
            {(language === Language.ARABIC ? dayNamesAr : dayNamesEn).map((day, i) => (
              <div key={i}>{day}</div>
            ))}
          </div>

          {/* Month days grid */}
          <div className="grid grid-cols-7 gap-1 place-items-center">
            {renderCalendar()}
          </div>

          {/* Quick Date info summary card */}
          <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={styles.muted}>{language === Language.ARABIC ? 'الشهر القبطي:' : 'Coptic Month:'}</span>
              <span className={`font-bold ${styles.text} font-coptic`}>
                {data?.copticMonthString || (data?.copticDate?.split(' ')[0])}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className={styles.muted}>{language === Language.ARABIC ? 'الحالة الليتورجية:' : 'Season:'}</span>
              <span className="font-semibold text-amber-500">
                {data?.seasonInfo?.season || (language === Language.ARABIC ? 'فترة سنوي' : 'Annual')}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Synaxarium;
