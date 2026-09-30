
import React, { useState } from 'react';
import { useBible } from '../BibleProvider';
import { Language } from '../types';
import { THEMES } from '../constants';
import { Bookmark, Trash2, BookOpen, Search, Copy, Check } from 'lucide-react';

const Bookmarks: React.FC = () => {
  const { bookmarks, toggleBookmark, theme, language, t, setSelectedBook, setSelectedChapter } = useBible();
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  const filteredBookmarks = bookmarks.filter(b => 
    b.verse.text.toLowerCase().includes(search.toLowerCase()) ||
    b.verse.book_name.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenInReader = (bookId: string, chapter: number) => {
    setSelectedBook(bookId);
    setSelectedChapter(chapter);
  };

  const handleCopy = (id: string, text: string, ref: string) => {
    navigator.clipboard.writeText(`"${text}" (${ref})`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className={`p-6 sm:p-8 md:p-12 max-w-4xl mx-auto w-full min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-neutral-950 shadow-md shadow-amber-500/20">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${styles.text} tracking-tight font-coptic`}>
              {t('bookmarks')}
            </h2>
            <p className={`text-xs ${styles.muted} font-sans`}>
              {bookmarks.length} {t('verses')} {isRtl ? 'محفوظة' : 'saved'}
            </p>
          </div>
        </div>

        {bookmarks.length > 0 && (
          <div className="relative max-w-xs w-full">
            <Search className={`w-3.5 h-3.5 absolute ${isRtl ? 'right-3.5' : 'left-3.5'} top-3 text-slate-400 opacity-60`} />
            <input 
              type="text"
              placeholder={t('search')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`w-full ${isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 text-xs rounded-xl border ${styles.border} ${styles.secondary} ${styles.text} outline-none focus:ring-2 focus:ring-amber-500/40`}
            />
          </div>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-24 space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-black/5 dark:bg-white/5 mx-auto flex items-center justify-center text-amber-500/40">
            <Bookmark className="w-8 h-8" />
          </div>
          <p className={`${styles.muted} text-sm font-sans`}>{t('noBookmarks')}</p>
          <p className={`text-xs opacity-50 ${styles.muted}`}>
            {isRtl ? 'انقر على أيقونة الإشارة المرجعية بجانب أي آية لحفظها هنا' : 'Hover over any verse and click the bookmark icon to save it here.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredBookmarks.map(b => {
            const ref = `${b.verse.book_name} ${b.verse.chapter}:${b.verse.verse}`;
            return (
              <div 
                key={b.id} 
                className={`p-6 rounded-3xl border ${styles.border} ${styles.secondary} shadow-[0_4px_25px_rgba(0,0,0,0.03)] backdrop-blur-xl relative group transition-all hover:border-amber-500/40`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/5 dark:border-white/5">
                  <span className="text-xs font-bold font-coptic text-amber-500">
                    {ref}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(b.id, b.verse.text, ref)}
                      className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 opacity-60 hover:opacity-100 transition-all text-xs"
                      title="Copy"
                    >
                      {copiedId === b.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    
                    <button 
                      onClick={() => handleOpenInReader(b.verse.book_id, b.verse.chapter)}
                      className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 opacity-60 hover:opacity-100 transition-all text-xs"
                      title={t('openInBible')}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                    </button>

                    <button 
                      onClick={() => toggleBookmark(b.verse)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-colors text-xs"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className={`${styles.text} text-base sm:text-lg leading-relaxed font-editorial font-medium text-justify`}>
                  {b.verse.text}
                </p>

                <div className="mt-4 pt-2 flex items-center justify-between text-[10px] font-mono opacity-50">
                  <span>{new Date(b.createdAt).toLocaleDateString()}</span>
                  <span>v.{b.verse.verse}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
