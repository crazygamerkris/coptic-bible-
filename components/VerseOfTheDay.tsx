
import React, { useState, useEffect } from 'react';
import { useBible } from '../BibleProvider';
import { getDailyInsight } from '../services/insightService';
import { DailyVerse } from '../data/dailyInsights';
import { Language } from '../types';
import { THEMES } from '../constants';
import { Sparkles, BookOpen, Copy, Check, Quote } from 'lucide-react';

const VerseOfTheDay: React.FC = () => {
  const { language, theme, t, setSelectedBook, setSelectedChapter } = useBible();
  const [insight, setInsight] = useState<DailyVerse | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  const loadDailyInsight = async () => {
    setLoading(true);
    const data = await getDailyInsight(new Date(), language);
    setInsight(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDailyInsight();
  }, [language]);

  const handleCopy = () => {
    if (!insight) return;
    navigator.clipboard.writeText(`"${insight.text}" — ${insight.reference}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`p-6 sm:p-8 md:p-12 max-w-4xl mx-auto w-full space-y-10 min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      {/* Top Title */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 mx-auto flex items-center justify-center text-neutral-950 shadow-md shadow-amber-500/20 mb-2">
          <Sparkles className="w-6 h-6" />
        </div>
        <h2 className={`text-3xl sm:text-4xl font-bold ${styles.text} tracking-tight font-coptic`}>
          {t('insights')}
        </h2>
        <p className={`${styles.muted} text-xs font-bold uppercase tracking-widest opacity-70 font-sans`}>
          {isRtl ? 'القوت الروحي اليومي وتأملات الآباء' : 'Daily Spiritual Nourishment & Patristic Meditation'}
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-28 space-y-4">
          <div className="h-9 w-9 border-3 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
          <p className={`${styles.muted} text-xs font-bold uppercase tracking-widest animate-pulse`}>
            {t('loading')}
          </p>
        </div>
      ) : insight && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Main Editorial Verse Card */}
          <div className={`p-8 sm:p-12 md:p-14 rounded-3xl ${styles.secondary} border ${styles.border} shadow-[0_8px_35px_rgba(0,0,0,0.04)] backdrop-blur-xl relative overflow-hidden group`}>
            {/* Gold specular rim */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />
            
            <Quote className="w-20 h-20 text-amber-500/5 absolute right-6 top-6 select-none pointer-events-none" />
            
            <p className={`text-2xl sm:text-3xl md:text-4xl leading-relaxed ${styles.text} relative z-10 font-serif font-medium text-justify italic`}>
              "{insight.text}"
            </p>
            
            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex items-center justify-between flex-wrap gap-4 relative z-10">
              <span className="text-lg sm:text-xl font-bold text-amber-500 font-coptic">
                ✦ {insight.reference}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 px-3 rounded-xl border border-black/5 dark:border-white/10 hover:bg-amber-500/10 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Patristic Reflection Card */}
          <div className={`p-8 rounded-3xl border ${styles.border} ${styles.cardBg} shadow-sm backdrop-blur-xl space-y-4`}>
            <div className="flex items-center gap-2.5 pb-3 border-b border-black/5 dark:border-white/5">
              <span className="text-lg">🕯️</span>
              <h3 className={`text-lg sm:text-xl font-bold ${styles.text} font-coptic`}>
                {t('dailyReflection')}
              </h3>
            </div>
            
            <p className={`${styles.text} text-base sm:text-lg leading-relaxed whitespace-pre-wrap font-editorial font-medium opacity-90 text-justify`}>
              {insight.reflection}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerseOfTheDay;
