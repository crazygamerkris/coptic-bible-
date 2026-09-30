
import React, { useState } from 'react';
import { useBible } from '../BibleProvider';
import { Verse, Language } from '../types';
import { THEMES } from '../constants';
import { Bookmark, Highlighter, Copy, Check, Sparkles } from 'lucide-react';

interface VerseCardProps {
  verse: Verse;
  fontSizeClass?: string;
}

const HIGHLIGHT_COLORS = [
  { name: 'Gold', value: 'rgba(245, 158, 11, 0.22)', border: '#f59e0b' },
  { name: 'Emerald', value: 'rgba(16, 185, 129, 0.22)', border: '#10b981' },
  { name: 'Sky', value: 'rgba(14, 165, 233, 0.22)', border: '#0ea5e9' },
  { name: 'Lavender', value: 'rgba(168, 85, 247, 0.22)', border: '#a855f7' },
  { name: 'Rose', value: 'rgba(244, 63, 94, 0.22)', border: '#f43f5e' }
];

const VerseCard: React.FC<VerseCardProps> = ({ verse, fontSizeClass = 'text-base sm:text-lg leading-[1.85]' }) => {
  const { toggleBookmark, bookmarks, toggleHighlight, highlights, theme, language, t } = useBible();
  const [copied, setCopied] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;
  
  const vId = `${verse.book_id}-${verse.chapter}-${verse.verse}`;
  const isBookmarked = bookmarks.some(b => b.id === vId);
  const highlight = highlights.find(h => h.id === vId);

  const handleCopy = () => {
    const textToCopy = `"${verse.text}" (${verse.book_name} ${verse.chapter}:${verse.verse})`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div 
      className={`group relative p-3 sm:p-4 rounded-2xl transition-all duration-200 ${
        isBookmarked 
          ? (isRtl 
              ? 'border-r-3 border-amber-500 bg-amber-500/5' 
              : 'border-l-3 border-amber-500 bg-amber-500/5') 
          : 'hover:bg-black/5 dark:hover:bg-white/5'
      }`}
      style={{ 
        backgroundColor: highlight ? highlight.color : undefined,
        borderLeft: !isRtl && highlight ? `3px solid rgba(245, 158, 11, 0.7)` : undefined,
        borderRight: isRtl && highlight ? `3px solid rgba(245, 158, 11, 0.7)` : undefined
      }}
    >
      <div className={`flex items-baseline gap-3 sm:gap-4 ${isRtl ? 'flex-row' : ''}`}>
        {/* Apple Books style verse number pill */}
        <span className={`text-[11px] sm:text-xs font-mono font-semibold tracking-tighter select-none min-w-[24px] shrink-0 text-amber-500/80 ${isRtl ? 'text-left' : 'text-right'}`}>
          {verse.verse}
        </span>
        
        {/* Verse text with high-end editorial typography */}
        <p className={`${styles.text} ${fontSizeClass} ${isRtl ? 'font-arabic' : 'font-editorial font-medium'} flex-1 text-justify transition-all duration-150`}>
          {verse.text}
        </p>
      </div>

      {/* Floating Apple-grade Action Bar on Hover/Focus */}
      <div 
        className={`absolute top-0 ${isRtl ? 'left-3' : 'right-3'} opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all duration-200 z-10 -translate-y-1/2 flex items-center gap-1 p-1 rounded-2xl ${styles.secondary} border ${styles.border} shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-2xl`}
      >
        {/* Bookmark Toggle */}
        <button 
          onClick={() => toggleBookmark(verse)}
          className={`p-1.5 rounded-xl transition-all ${
            isBookmarked 
              ? 'bg-amber-500 text-neutral-950 shadow-sm' 
              : 'hover:bg-black/10 dark:hover:bg-white/10 opacity-70 hover:opacity-100'
          }`}
          title={isBookmarked ? 'Remove Bookmark' : t('bookmarks')}
        >
          <Bookmark className="w-3.5 h-3.5" />
        </button>

        {/* Highlight Color Trigger */}
        <div className="relative">
          <button 
            onClick={() => setShowColorPicker(!showColorPicker)}
            className={`p-1.5 rounded-xl transition-all ${
              highlight 
                ? 'bg-amber-500/20 text-amber-500' 
                : 'hover:bg-black/10 dark:hover:bg-white/10 opacity-70 hover:opacity-100'
            }`}
            title={t('highlight')}
          >
            <Highlighter className="w-3.5 h-3.5" />
          </button>

          {/* Color Palette Popover */}
          {showColorPicker && (
            <div className={`absolute bottom-full mb-2 ${isRtl ? 'right-0' : 'left-0'} p-1.5 rounded-2xl ${styles.secondary} border ${styles.border} shadow-2xl backdrop-blur-2xl flex gap-1.5 z-20 animate-in zoom-in-95 duration-150`}>
              {HIGHLIGHT_COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={() => {
                    toggleHighlight(vId, c.value);
                    setShowColorPicker(false);
                  }}
                  className="w-5 h-5 rounded-full border border-black/10 dark:border-white/10 hover:scale-125 transition-transform"
                  style={{ backgroundColor: c.border }}
                  title={c.name}
                />
              ))}
              {highlight && (
                <button
                  onClick={() => {
                    toggleHighlight(vId, '');
                    setShowColorPicker(false);
                  }}
                  className="px-1.5 text-[10px] font-bold text-red-400 hover:text-red-500"
                  title="Remove Highlight"
                >
                  ✕
                </button>
              )}
            </div>
          )}
        </div>

        {/* Copy Verse */}
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 opacity-70 hover:opacity-100 transition-all text-xs"
          title="Copy Verse"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};

export default VerseCard;
