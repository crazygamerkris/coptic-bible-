
import React, { useState, useEffect, useMemo } from 'react';
import { useBible } from '../BibleProvider';
import { BIBLE_BOOKS, THEMES } from '../constants';
import { Language } from '../types';
import { signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { auth } from '../lib/firebase';
import AuthModal from './AuthModal';
import { fetchTodayCopticCalendar, CopticCalendarDate } from '../services/copticApiService';
import { 
  BookOpen, Clock, Calendar, Bookmark as BookmarkIcon, 
  Sparkles, Palette, Search, PanelLeftClose, 
  LogOut, User as UserIcon, ChevronDown, Check, Cross
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
  activeView: 'reader' | 'bookmarks' | 'synaxarium' | 'agpeya' | 'insights' | 'themes';
  setActiveView: (view: 'reader' | 'bookmarks' | 'synaxarium' | 'agpeya' | 'insights' | 'themes') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeView, setActiveView }) => {
  const { 
    language, 
    setLanguage, 
    selectedBook, 
    setSelectedBook, 
    selectedChapter,
    setSelectedChapter,
    theme, 
    t,
    user,
    syncing
  } = useBible();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedBook, setExpandedBook] = useState<string | null>(selectedBook);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [todayCoptic, setTodayCoptic] = useState<CopticCalendarDate | null>(null);
  const [testamentFilter, setTestamentFilter] = useState<'all' | 'ot' | 'nt'>('all');
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  // Load today's Coptic date
  useEffect(() => {
    fetchTodayCopticCalendar(language).then(res => {
      if (res) setTodayCoptic(res);
    });
  }, [language]);

  // Auto-expand the current book when it changes
  useEffect(() => {
    if (selectedBook) {
      setExpandedBook(selectedBook);
    }
  }, [selectedBook]);

  // Split Old & New Testament (OT has 39 books, NT has 27)
  const filteredBooks = useMemo(() => {
    return BIBLE_BOOKS.filter((b, idx) => {
      const matchesSearch = b.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            b.nameAr.includes(searchTerm);
      if (!matchesSearch) return false;
      if (testamentFilter === 'ot') return idx < 39;
      if (testamentFilter === 'nt') return idx >= 39;
      return true;
    });
  }, [searchTerm, testamentFilter]);

  const handleBookClick = (bookId: string) => {
    setExpandedBook(prev => prev === bookId ? null : bookId);
  };

  const handleChapterClick = (bookId: string, chapter: number) => {
    setSelectedBook(bookId);
    setSelectedChapter(chapter);
    setActiveView('reader');
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const navItems = [
    { id: 'reader', icon: BookOpen, label: 'reader' },
    { id: 'agpeya', icon: Clock, label: 'agpeya' },
    { id: 'synaxarium', icon: Calendar, label: 'synaxarium' },
    { id: 'bookmarks', icon: BookmarkIcon, label: 'bookmarks' },
    { id: 'insights', icon: Sparkles, label: 'insights' },
    { id: 'themes', icon: Palette, label: 'themes' },
  ];

  return (
    <>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      
      {/* Mobile Backdrop with Blur */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-md transition-opacity duration-300" 
          onClick={onClose}
        />
      )}

      {/* Main Sidebar Panel */}
      <aside 
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`fixed lg:sticky top-0 inset-y-0 ${isRtl ? 'right-0' : 'left-0'} z-50 h-screen w-80 md:w-84 flex-shrink-0 ${styles.secondary} ${styles.border} border-x transition-all duration-300 transform ${
          isOpen 
            ? 'translate-x-0 opacity-100 shadow-[0_0_50px_rgba(0,0,0,0.3)] lg:shadow-none' 
            : `${isRtl ? 'translate-x-full' : '-translate-x-full'} opacity-0 pointer-events-none lg:w-0 lg:border-none lg:p-0 overflow-hidden`
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header with Luxury Typography & Collapse Button */}
          <div className={`p-5 pb-4 border-b ${styles.border} bg-white/5 backdrop-blur-md`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-neutral-950 font-bold shadow-md shadow-amber-500/20 shrink-0">
                  <span className="font-coptic text-sm">☥</span>
                </div>
                <div className="overflow-hidden">
                  <h1 className={`text-base font-coptic font-bold ${styles.text} truncate tracking-tight`}>
                    {t('appName')}
                  </h1>
                  <p className={`text-[10px] uppercase font-semibold tracking-widest ${styles.muted} opacity-70`}>
                    Sacred Companion
                  </p>
                </div>
              </div>
              
              {/* Dedicated Hide Sidebar Button */}
              <button
                onClick={onClose}
                title={t('hideSidebar')}
                className={`p-2 rounded-xl border ${styles.border} ${styles.text} hover:bg-amber-500/15 hover:border-amber-500/40 transition-all opacity-80 hover:opacity-100 flex items-center justify-center shrink-0`}
              >
                <PanelLeftClose className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
            
            {/* Coptic Liturgical Date Card */}
            {todayCoptic && (
              <div 
                onClick={() => { setActiveView('synaxarium'); if(window.innerWidth < 1024) onClose(); }}
                className="mt-3.5 p-2.5 px-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between cursor-pointer hover:bg-amber-500/15 transition-all group shadow-sm"
                title="View Liturgical Calendar & Commemorations"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="text-sm">⛪</span>
                  <span className="text-xs font-semibold text-amber-500 truncate group-hover:text-amber-400 transition-colors">
                    {todayCoptic.dateString}
                  </span>
                </div>
                <span className="text-xs text-amber-500 font-bold opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">›</span>
              </div>
            )}
            
            {/* Apple Segmented Language Picker */}
            <div className="mt-3.5 p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex gap-1">
              <button 
                onClick={() => setLanguage(Language.ENGLISH)}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                  language === Language.ENGLISH 
                    ? `${styles.pillActive} shadow-sm` 
                    : `${styles.muted} hover:${styles.text}`
                }`}
              >
                English
              </button>
              <button 
                onClick={() => setLanguage(Language.ARABIC)}
                className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-lg transition-all ${
                  language === Language.ARABIC 
                    ? `${styles.pillActive} shadow-sm` 
                    : `${styles.muted} hover:${styles.text}`
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Navigation Items (Apple SideBar Style) */}
          <nav className="p-3 space-y-1 overflow-y-auto custom-scrollbar flex-1">
            <div className="space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveView(item.id as any); if(window.innerWidth < 1024 && item.id !== 'reader') onClose(); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all ${
                      isActive 
                        ? `${styles.accent} ${styles.text} font-bold shadow-sm ring-1 ring-amber-500/20` 
                        : `hover:bg-black/5 dark:hover:bg-white/5 ${styles.muted} hover:${styles.text}`
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-500' : 'opacity-70'}`} />
                    <span className="text-xs md:text-sm tracking-tight">{t(item.label)}</span>
                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500" />}
                  </button>
                );
              })}
            </div>

            {/* Book & Chapter Navigation when inside Reader */}
            {activeView === 'reader' && (
              <div className="mt-5 pt-4 border-t border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between px-2 mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${styles.muted} opacity-70`}>
                    {t('books')}
                  </span>
                  
                  {/* OT / NT segmented filter */}
                  <div className="flex gap-1 text-[10px] p-0.5 rounded-lg bg-black/5 dark:bg-white/5">
                    <button 
                      onClick={() => setTestamentFilter('all')}
                      className={`px-1.5 py-0.5 rounded font-bold ${testamentFilter === 'all' ? 'bg-amber-500 text-neutral-950' : 'opacity-60'}`}
                    >
                      All
                    </button>
                    <button 
                      onClick={() => setTestamentFilter('ot')}
                      className={`px-1.5 py-0.5 rounded font-bold ${testamentFilter === 'ot' ? 'bg-amber-500 text-neutral-950' : 'opacity-60'}`}
                    >
                      OT
                    </button>
                    <button 
                      onClick={() => setTestamentFilter('nt')}
                      className={`px-1.5 py-0.5 rounded font-bold ${testamentFilter === 'nt' ? 'bg-amber-500 text-neutral-950' : 'opacity-60'}`}
                    >
                      NT
                    </button>
                  </div>
                </div>

                {/* Sleek Search Box */}
                <div className="relative mb-3 px-1">
                  <Search className={`w-3.5 h-3.5 absolute ${isRtl ? 'right-4' : 'left-4'} top-3 text-slate-400 opacity-60`} />
                  <input 
                    type="text" 
                    placeholder={t('search')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full ${isRtl ? 'pr-8 pl-3' : 'pl-8 pr-3'} py-2 text-xs rounded-xl border focus:ring-2 focus:ring-amber-500/40 outline-none transition-all ${styles.secondary} ${styles.border} ${styles.text} placeholder:opacity-40`}
                  />
                </div>
                
                {/* Accordion Book List */}
                <div className="space-y-1 px-1 max-h-[42vh] overflow-y-auto custom-scrollbar pr-1">
                  {filteredBooks.map(book => {
                    const isExpanded = expandedBook === book.id;
                    const isCurrentBook = selectedBook === book.id;
                    
                    return (
                      <div key={book.id} className="flex flex-col">
                        <button
                          onClick={() => handleBookClick(book.id)}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition-all ${
                            isCurrentBook 
                              ? `${styles.accent} ${styles.text} font-bold shadow-xs` 
                              : `hover:bg-black/5 dark:hover:bg-white/5 ${styles.muted} hover:${styles.text}`
                          }`}
                        >
                          <span className="truncate">{isRtl ? book.nameAr : book.nameEn}</span>
                          <ChevronDown className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-amber-500' : ''}`} />
                        </button>
                        
                        {isExpanded && (
                          <div className={`grid grid-cols-5 gap-1.5 p-2.5 my-1 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 animate-in slide-in-from-top-2 duration-150`}>
                            {Array.from({ length: book.chapters }, (_, i) => i + 1).map(chapterNum => {
                              const isCurrentChapter = isCurrentBook && selectedChapter === chapterNum;
                              return (
                                <button
                                  key={chapterNum}
                                  onClick={() => handleChapterClick(book.id, chapterNum)}
                                  className={`aspect-square flex items-center justify-center text-[10px] font-bold rounded-xl transition-all ${
                                    isCurrentChapter 
                                      ? `${styles.pillActive}` 
                                      : `hover:bg-black/10 dark:hover:bg-white/10 ${styles.text} opacity-70 hover:opacity-100`
                                  }`}
                                >
                                  {chapterNum}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>

          {/* User Account & Bottom Footer */}
          <div className={`p-4 border-t ${styles.border} bg-white/5 backdrop-blur-md`}>
            {user ? (
              <div className="flex items-center justify-between p-2.5 px-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-xs font-bold shrink-0">
                    <UserIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className={`text-[11px] font-bold truncate ${styles.text}`}>{user.email}</p>
                    <p className={`text-[9px] uppercase tracking-wider ${styles.muted} opacity-60`}>
                      {syncing ? '● Syncing...' : 'Cloud Synced'}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => signOut(auth)} 
                  title="Sign Out"
                  className="p-1.5 rounded-lg text-red-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className={`w-full py-2.5 px-4 rounded-xl ${styles.pillActive} text-xs font-bold transition-all flex items-center justify-center gap-2`}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>{t('signIn')}</span>
              </button>
            )}

            <div className="mt-2 text-center">
              <p className={`text-[9px] ${styles.muted} opacity-50`}>
                Press <kbd className="px-1 py-0.5 rounded bg-black/10 dark:bg-white/10 font-mono">⌘B</kbd> to toggle
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
