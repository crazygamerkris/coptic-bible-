
import React, { useState, useEffect } from 'react';
import { BibleProvider, useBible } from './BibleProvider';
import Sidebar from './components/Sidebar';
import BibleReader from './components/BibleReader';
import Bookmarks from './components/Bookmarks';
import Synaxarium from './components/Synaxarium';
import Agpeya from './components/Agpeya';
import VerseOfTheDay from './components/VerseOfTheDay';
import ThemeSelector from './components/ThemeSelector';
import { THEMES } from './constants';
import { Language } from './types';
import { PanelLeftOpen } from 'lucide-react';

const AppContent: React.FC = () => {
  const [activeView, setActiveView] = useState<'reader' | 'bookmarks' | 'synaxarium' | 'agpeya' | 'insights' | 'themes'>('reader');
  const { theme, language, t, isSidebarOpen, toggleSidebar, setIsSidebarOpen } = useBible();
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  // Keyboard shortcut: Ctrl+B or Cmd+B to toggle sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  const renderView = () => {
    switch(activeView) {
      case 'reader': return <BibleReader />;
      case 'bookmarks': return <Bookmarks />;
      case 'synaxarium': return <Synaxarium />;
      case 'agpeya': return <Agpeya />;
      case 'insights': return <VerseOfTheDay />;
      case 'themes': return <ThemeSelector />;
      default: return <BibleReader />;
    }
  };

  return (
    <div 
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`flex min-h-screen ${styles.bg} transition-colors duration-300 ${isRtl ? 'font-arabic' : ''}`}
    >
      {/* Sidebar Component */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onToggle={toggleSidebar}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen w-full transition-all duration-300 overflow-x-hidden">
        {/* Clean Apple-style top bar when sidebar is closed for views without integrated header */}
        {!isSidebarOpen && activeView !== 'reader' && (
          <header className={`p-3 px-6 border-b flex items-center justify-between ${styles.secondary} ${styles.border} backdrop-blur-2xl bg-white/70 dark:bg-black/70 shrink-0 sticky top-0 z-20`}>
            <button
              onClick={toggleSidebar}
              title={t('showSidebar')}
              className={`p-2 px-3.5 rounded-2xl border ${styles.border} ${styles.text} hover:bg-amber-500/15 hover:border-amber-500/40 transition-all flex items-center gap-2 text-xs font-semibold shadow-xs`}
            >
              <PanelLeftOpen className={`w-4 h-4 text-amber-500 ${isRtl ? 'rotate-180' : ''}`} />
              <span>{t('showSidebar')}</span>
            </button>
            <span className={`font-coptic font-bold text-sm ${styles.text} tracking-tight`}>
              {t('appName')}
            </span>
          </header>
        )}

        {/* Dynamic View Content */}
        <div className="flex-1 overflow-y-auto">
          {renderView()}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BibleProvider>
      <AppContent />
    </BibleProvider>
  );
};

export default App;
