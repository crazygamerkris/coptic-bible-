
import React, { useState, useEffect } from 'react';
import { useBible } from '../BibleProvider';
import { Language } from '../types';
import { THEMES } from '../constants';
import { AGPEYA_DATA, AgpeyaHour, AgpeyaSection } from '../data/agpeyaData';
import { fetchFullAgpeyaHour, getCurrentCanonicalHourId } from '../services/agpeyaService';
import { 
  Clock, ChevronLeft, ChevronRight, ChevronDown, 
  RotateCcw, BookOpen, Flame
} from 'lucide-react';

const Agpeya: React.FC = () => {
  const { language, theme, t, setSelectedBook, setSelectedChapter } = useBible();
  const [selectedHour, setSelectedHour] = useState<AgpeyaHour | null>(null);
  const [selectedWatch, setSelectedWatch] = useState<number>(0); // 0 = all, 1, 2, 3
  const [fullText, setFullText] = useState<AgpeyaSection[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [kyrieCount, setKyrieCount] = useState(0);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [currentCanonicalHour, setCurrentCanonicalHour] = useState<string>('Prime');
  
  // State for expanded psalm IDs
  const [expandedPsalms, setExpandedPsalms] = useState<Record<string, boolean>>({});
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  // Robust multilingual helper functions
  const getHourName = (hour: AgpeyaHour): string => {
    if (isRtl) return hour.nameAr || hour.nameEn || hour.name || '';
    return hour.nameEn || hour.name || hour.nameAr || '';
  };

  const getHourTime = (hour: AgpeyaHour): string => {
    if (isRtl) return hour.timeAr || hour.timeEn || hour.time || '';
    return hour.timeEn || hour.time || hour.timeAr || '';
  };

  const getHourTheme = (hour: AgpeyaHour): string => {
    if (isRtl) return hour.themeAr || hour.descriptionAr || hour.themeEn || hour.description || '';
    return hour.themeEn || hour.descriptionEn || hour.theme || hour.description || hour.themeAr || '';
  };

  const getSectionTitle = (section: AgpeyaSection): string => {
    if (isRtl) return section.titleAr || section.titleEn || section.title || '';
    return section.titleEn || section.title || section.titleAr || '';
  };

  const getSectionContent = (section: AgpeyaSection): string => {
    if (isRtl) return section.contentAr || section.contentEn || section.content || '';
    return section.contentEn || section.content || section.contentAr || '';
  };

  // Track live current canonical hour
  useEffect(() => {
    setCurrentCanonicalHour(getCurrentCanonicalHourId());
    const interval = setInterval(() => {
      setCurrentCanonicalHour(getCurrentCanonicalHourId());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Track scroll progress for reading bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch full hour text when hour or watch selection changes
  useEffect(() => {
    if (selectedHour) {
      const loadFullText = async () => {
        setLoading(true);
        setKyrieCount(0);
        setExpandedPsalms({}); // Reset expanded psalms when switching hours
        const result = await fetchFullAgpeyaHour(selectedHour.id, selectedWatch, language);
        if (result && result.length > 0) {
          setFullText(result);
        } else {
          setFullText(selectedHour.sections);
        }
        setLoading(false);
      };
      loadFullText();
    } else {
      setFullText(null);
      setExpandedPsalms({});
    }
  }, [selectedHour, selectedWatch, language]);

  const goToPsalmInBible = (num: number) => {
    setSelectedBook('PSA');
    setSelectedChapter(num);
  };

  const handleKyrieClick = () => {
    setKyrieCount(prev => (prev < 41 ? prev + 1 : 0));
  };

  const togglePsalm = (psalmId: string) => {
    setExpandedPsalms(prev => ({
      ...prev,
      [psalmId]: !prev[psalmId]
    }));
  };

  const getTextClass = () => {
    switch (textSize) {
      case 'large':
        return 'text-xl sm:text-2xl leading-[2]';
      case 'xlarge':
        return 'text-2xl sm:text-3xl leading-[2.2]';
      default:
        return 'text-lg sm:text-xl leading-[1.85]';
    }
  };

  // If viewing an individual hour's full prayers
  if (selectedHour) {
    const isMidnight = selectedHour.id === 'Midnight';

    return (
      <div className={`p-4 sm:p-8 md:p-12 max-w-4xl mx-auto w-full min-h-screen animate-in fade-in duration-300 ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
        {/* Top Reading Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-amber-500/10">
          <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-150 shadow-[0_0_10px_rgba(245,158,11,0.6)]" style={{ width: `${scrollProgress}%` }} />
        </div>

        {/* Top Navigation & Controls Bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4 pb-4 border-b border-black/5 dark:border-white/5">
          <button 
            onClick={() => { setSelectedHour(null); setSelectedWatch(0); }}
            className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${styles.muted} hover:text-amber-500 transition-colors p-2 px-3 rounded-xl hover:bg-amber-500/10`}
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{t('backToHours')}</span>
          </button>

          {/* Text Size & Quick Tools (Apple Segmented Style) */}
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${styles.muted} opacity-60`}>
              {t('fontSize')}:
            </span>
            <div className="flex p-0.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs">
              <button 
                onClick={() => setTextSize('normal')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${textSize === 'normal' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
              >
                A
              </button>
              <button 
                onClick={() => setTextSize('large')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${textSize === 'large' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
              >
                A+
              </button>
              <button 
                onClick={() => setTextSize('xlarge')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${textSize === 'xlarge' ? 'bg-amber-500 text-neutral-950 shadow-sm' : 'opacity-60 hover:opacity-100'}`}
              >
                A++
              </button>
            </div>
          </div>
        </div>

        {/* Hour Title & Time Badge */}
        <div className="mb-10 text-center space-y-3">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-500 bg-amber-500/10 p-1.5 px-4 rounded-full border border-amber-500/20 inline-block shadow-sm">
            {getHourTime(selectedHour)}
          </span>
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${styles.text} font-coptic tracking-tight`}>
            {getHourName(selectedHour)}
          </h1>
          <p className={`${styles.muted} text-sm sm:text-base max-w-xl mx-auto opacity-80 leading-relaxed font-sans`}>
            {getHourTheme(selectedHour)}
          </p>
        </div>

        {/* Midnight Watch Selector Pills if viewing Midnight Prayer */}
        {isMidnight && (
          <div className="mb-8 p-1.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex gap-1 justify-center max-w-lg mx-auto">
            {[
              { id: 0, label: isRtl ? 'جميع الخدم' : 'All Watches' },
              { id: 1, label: isRtl ? 'الخدمة الأولى' : '1st Watch' },
              { id: 2, label: isRtl ? 'الخدمة الثانية' : '2nd Watch' },
              { id: 3, label: isRtl ? 'الخدمة الثالثة' : '3rd Watch' }
            ].map(watch => (
              <button
                key={watch.id}
                onClick={() => setSelectedWatch(watch.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                  selectedWatch === watch.id 
                    ? `${styles.pillActive} shadow-sm` 
                    : `${styles.muted} hover:${styles.text}`
                }`}
              >
                {watch.label}
              </button>
            ))}
          </div>
        )}

        {/* Prayer Sections List */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center space-y-4">
            <div className="h-9 w-9 border-3 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
            <p className={`${styles.muted} text-xs font-bold uppercase tracking-widest animate-pulse`}>
              {t('loading')}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {fullText?.map((section, idx) => {
              const secTitle = getSectionTitle(section);
              const isKyrie = section.type === 'kyrie' || secTitle.includes('Kyrie') || secTitle.includes('كيرياليصون') || (section.titleEn && section.titleEn.includes('Kyrie'));
              const isPsalmsSection = section.type === 'psalms' || (section.psalmsList && section.psalmsList.length > 0) || secTitle.includes('Psalms') || secTitle.includes('المزامير');

              return (
                <section 
                  key={idx}
                  className={`p-6 sm:p-8 md:p-10 rounded-3xl border ${styles.border} ${styles.secondary} shadow-[0_4px_30px_rgba(0,0,0,0.03)] backdrop-blur-xl transition-all relative overflow-hidden`}
                >
                  {/* Section Title & Arabic Subtitle */}
                  <div className="mb-6 pb-4 border-b border-black/5 dark:border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 opacity-90 block mb-1">
                      {isRtl ? `القسم ${idx + 1}` : `Section ${idx + 1}`}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-bold ${styles.text} font-coptic tracking-tight`}>
                      {secTitle || (isRtl ? `صلاة ${idx + 1}` : `Prayer Section ${idx + 1}`)}
                    </h3>
                  </div>

                  {/* If Psalms Section: Render Minimalist Number Buttons */}
                  {isPsalmsSection && section.psalmsList && section.psalmsList.length > 0 ? (
                    <div className="space-y-6">
                      {/* Compact Numbered Psalm Selector Buttons */}
                      <div className="space-y-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${styles.muted} opacity-70 block`}>
                          {isRtl ? 'المزامير (اضغط على الرقم للقراءة):' : 'Psalms in this Hour (Tap number to expand):'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {section.psalmsList.map((psalm) => {
                            const isExpanded = !!expandedPsalms[psalm.id];
                            return (
                              <button
                                key={psalm.id}
                                onClick={() => togglePsalm(psalm.id)}
                                className={`min-w-[2.25rem] h-9 px-2.5 rounded-xl text-xs font-mono font-bold transition-all shadow-xs flex items-center justify-center ${
                                  isExpanded
                                    ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/40 scale-105'
                                    : `bg-black/5 dark:bg-white/5 hover:bg-amber-500/20 hover:border-amber-500/40 ${styles.text} border ${styles.border}`
                                }`}
                                title={`Psalm ${psalm.num || psalm.id}`}
                              >
                                <span>{psalm.num || psalm.id}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Expanded Psalm Cards */}
                      <div className="space-y-4 pt-2">
                        {section.psalmsList.map((psalm) => {
                          const isExpanded = !!expandedPsalms[psalm.id];
                          if (!isExpanded) return null;

                          const verses = isRtl ? psalm.versesAr : psalm.versesEn;
                          const fallbackText = isRtl ? (psalm.textAr || psalm.titleAr) : (psalm.textEn || psalm.titleEn);
                          const psalmTitle = isRtl ? (psalm.titleAr || psalm.titleEn) : (psalm.titleEn || psalm.titleAr);

                          return (
                            <div 
                              key={psalm.id}
                              className={`p-6 sm:p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 transition-all animate-in fade-in zoom-in-98 duration-200`}
                            >
                              <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-500/15 flex-wrap gap-2">
                                <div>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                                    {isRtl ? `المزمور ${psalm.num || psalm.id}` : `Psalm ${psalm.num || psalm.id}`}
                                  </span>
                                  <h4 className={`text-base sm:text-lg font-bold ${styles.text} font-coptic`}>
                                    {psalmTitle}
                                  </h4>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => goToPsalmInBible(psalm.num || 1)}
                                    className="p-1.5 px-3 rounded-xl text-xs font-semibold border border-amber-500/40 text-amber-500 hover:bg-amber-500 hover:text-neutral-950 transition-all flex items-center gap-1.5"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>{t('openInBible')}</span>
                                  </button>

                                  <button
                                    onClick={() => togglePsalm(psalm.id)}
                                    className="p-1.5 px-2.5 rounded-xl text-xs font-bold bg-black/10 dark:bg-white/10 hover:bg-amber-500 hover:text-neutral-950 text-amber-500 transition-colors"
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>

                              {/* Verse by verse text */}
                              <div className={`${getTextClass()} ${styles.text} opacity-95 text-justify leading-relaxed font-editorial font-medium`}>
                                {verses && verses.length > 0 ? (
                                  <div className="space-y-2">
                                    {verses.map((v, vIdx) => (
                                      <p key={vIdx} className="inline mr-1">
                                        <sup className="text-amber-500 font-mono font-bold mx-1 text-xs">({v.num})</sup>
                                        <span>{v.text} </span>
                                      </p>
                                    ))}
                                  </div>
                                ) : (
                                  <div className="whitespace-pre-wrap font-editorial">
                                    {fallbackText}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* Default text content for non-psalms sections (Opening, Intro, Gospel, Litanies, etc.) */
                    <div className={`${getTextClass()} ${styles.text} opacity-95 whitespace-pre-wrap selection:bg-amber-500/30 text-justify leading-relaxed font-editorial font-medium`}>
                      {getSectionContent(section)}
                    </div>
                  )}

                  {/* Interactive Kyrie Eleison 41x Bead Counter */}
                  {isKyrie && (
                    <div className="mt-8 pt-6 border-t border-amber-500/20 bg-amber-500/5 p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                          <span className="text-xs sm:text-sm font-bold text-amber-500">
                            {t('beadsCounter')} ({kyrieCount} / 41)
                          </span>
                        </div>
                        <button
                          onClick={() => setKyrieCount(0)}
                          className={`text-xs ${styles.muted} hover:text-amber-500 font-bold flex items-center gap-1`}
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>{t('resetBeads')}</span>
                        </button>
                      </div>

                      {/* Clickable Beads Grid */}
                      <div 
                        onClick={handleKyrieClick}
                        className="grid grid-cols-7 sm:grid-cols-11 gap-2 cursor-pointer p-4 rounded-2xl border border-dashed border-amber-500/30 hover:bg-amber-500/10 transition-colors"
                        title="Click or tap to count Kyrie Eleison beads"
                      >
                        {Array.from({ length: 41 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`aspect-square rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition-all duration-200 ${
                              i < kyrieCount 
                                ? 'bg-gradient-to-tr from-amber-500 to-amber-300 text-neutral-950 shadow-[0_0_10px_rgba(245,158,11,0.6)] scale-105' 
                                : `border border-current opacity-25 ${styles.text}`
                            }`}
                          >
                            {i + 1}
                          </div>
                        ))}
                      </div>
                      <p className={`text-center text-[11px] mt-3 ${styles.muted} opacity-70`}>
                        {isRtl ? 'انقر على المسبحة للعد أثناء التلاوة' : 'Tap on the prayer beads to advance your prayer count'}
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* Sticky Bottom Completion Bar */}
        {!loading && (
          <div className={`fixed bottom-0 left-0 right-0 p-4 backdrop-blur-2xl bg-white/70 dark:bg-black/70 border-t ${styles.border} z-30 flex items-center justify-center gap-4`}>
            <button 
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`px-8 py-2.5 rounded-full ${styles.pillActive} font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg`}
            >
              {isRtl ? 'آمين • العودة للأعلى' : 'Amen • Return to Top'}
            </button>
          </div>
        )}
      </div>
    );
  }

  // Primary Canonical Hours Grid View
  return (
    <div className={`p-6 md:p-12 max-w-6xl mx-auto w-full min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      {/* Header */}
      <div className="mb-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 mx-auto flex items-center justify-center text-neutral-950 shadow-lg shadow-amber-500/25 mb-3">
          <Clock className="w-7 h-7" />
        </div>
        <h2 className={`text-4xl md:text-5xl font-bold ${styles.text} tracking-tight font-coptic`}>
          {t('agpeya')}
        </h2>
        <p className={`${styles.muted} text-base max-w-2xl mx-auto opacity-80 leading-relaxed font-sans`}>
          {isRtl 
            ? 'كتاب صلوات السواعي الكامل للكنيسة القبطية الأرثوذكسية، مع المزامير التفاعلية والأناجيل والقطع والتحاليل.'
            : 'The 7 Canonical Hours of the Coptic Orthodox Church with interactive expandable Psalms, Gospels, Litanies, and Absolutions.'}
        </p>

        {/* Live Active Canonical Hour Alert Card */}
        <div className="mt-6 inline-flex items-center gap-3 p-3 px-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-sm animate-in fade-in">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className={`text-xs md:text-sm font-semibold ${styles.text}`}>
            {isRtl ? `صلاة الساعة الحالية: ` : `Current Canonical Hour: `}
            <span className="text-amber-500 font-bold uppercase">
              {(() => {
                const curHour = AGPEYA_DATA.find(h => h.id === currentCanonicalHour) || AGPEYA_DATA[0];
                return getHourName(curHour);
              })()}
            </span>
          </span>
          <button
            onClick={() => {
              const active = AGPEYA_DATA.find(h => h.id === currentCanonicalHour) || AGPEYA_DATA[0];
              setSelectedHour(active);
            }}
            className="px-3 py-1 rounded-xl bg-amber-500 text-neutral-950 font-bold text-xs shadow-sm hover:brightness-110 transition-all ml-2"
          >
            {t('currentHourBadge')}
          </button>
        </div>
      </div>

      {/* Grid of Canonical Hours (Apple Health style luxury cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AGPEYA_DATA.map((hour) => {
          const isCurrent = hour.id === currentCanonicalHour;
          const hourName = getHourName(hour);
          const hourTime = getHourTime(hour);
          const hourTheme = getHourTheme(hour);

          return (
            <button
              key={hour.id}
              onClick={() => setSelectedHour(hour)}
              className={`group relative p-7 rounded-3xl border text-left transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                isCurrent 
                  ? 'border-amber-500/60 shadow-[0_8px_35px_rgba(245,158,11,0.18)] bg-amber-500/5' 
                  : `${styles.cardBg} ${styles.border} hover:border-amber-500/40 hover:-translate-y-1`
              }`}
            >
              {/* Glowing Rim Highlight for Current Hour */}
              {isCurrent && (
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-mono font-bold tracking-widest uppercase text-amber-500 p-1 px-3 rounded-full bg-amber-500/10 border border-amber-500/20`}>
                    {hourTime}
                  </span>
                  {isCurrent && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 p-1 px-2.5 rounded-full border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {isRtl ? 'الآن' : 'Now'}
                    </span>
                  )}
                </div>

                <h3 className={`text-xl sm:text-2xl font-bold ${styles.text} font-coptic group-hover:text-amber-500 transition-colors mb-2`}>
                  {hourName}
                </h3>
                <p className={`${styles.muted} text-xs leading-relaxed opacity-75 font-sans`}>
                  {hourTheme}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                <span className={`text-[11px] font-semibold text-amber-500 flex items-center gap-1 group-hover:translate-x-1 transition-transform`}>
                  <span>{isRtl ? 'ابدأ الصلاة' : 'Begin Prayer'}</span>
                  <span>{isRtl ? '←' : '→'}</span>
                </span>
                <span className="text-xs opacity-40 font-mono">
                  {hour.sections.length} {isRtl ? 'أقسام' : 'Parts'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Agpeya;
