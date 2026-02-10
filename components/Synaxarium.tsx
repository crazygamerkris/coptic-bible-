
import React, { useState, useEffect } from 'react';
import { useBible } from '../BibleProvider';
import { Language, Theme } from '../types';
import { THEMES } from '../constants';
import { fetchSynaxariumData, ExtendedCopticDayData } from '../services/synaxariumService';

const Synaxarium: React.FC = () => {
  const { language, theme, t } = useBible();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [data, setData] = useState<ExtendedCopticDayData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchSynaxariumData(selectedDate);
      setData(result);
      setLoading(false);
    };
    loadData();
  }, [selectedDate]);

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
      days.push(<div key={`empty-${i}`} className="h-9 w-9" />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const isSelected = 
        selectedDate.getDate() === d && 
        selectedDate.getMonth() === month && 
        selectedDate.getFullYear() === year;

      days.push(
        <button
          key={d}
          onClick={() => setSelectedDate(new Date(year, month, d))}
          className={`h-9 w-9 flex items-center justify-center rounded-full text-sm transition-all duration-200 ${
            isSelected 
              ? 'bg-amber-500 text-neutral-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-110' 
              : `hover:bg-amber-500/20 ${styles.text}`
          }`}
        >
          {d}
        </button>
      );
    }

    return days;
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className={`p-6 md:p-10 max-w-7xl mx-auto w-full min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      
      {/* Header */}
      <div className={`p-8 mb-10 rounded-sm border ${styles.border} ${styles.secondary} bg-opacity-50 shadow-sm`}>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-3xl">⛪</span>
          <h2 className={`text-3xl md:text-4xl font-bold ${styles.text} tracking-tight`}>Synaxarium</h2>
        </div>
        <p className={`text-base md:text-lg opacity-70 ${styles.text}`}>
          Liturgical Calendar & Commemorations
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Main Display Area */}
        <div className={`flex-1 p-6 md:p-10 rounded-sm border ${styles.border} ${styles.secondary} shadow-xl min-h-[500px] w-full transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
          <div className={isRtl ? 'rtl' : 'ltr'}>
            <h3 className={`text-2xl md:text-3xl font-bold ${styles.text} mb-1 opacity-90`}>
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </h3>
            
            <p className="text-amber-500 font-bold text-xl md:text-2xl mb-12">
              {data?.copticDate}
            </p>

            {/* Section 1: Major Feasts */}
            {data?.majorFeasts && data.majorFeasts.length > 0 && (
              <div className="mb-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-xl">🌟</span>
                  <p className={`text-amber-500 text-[10px] font-bold uppercase tracking-[0.4em]`}>
                    Major Feasts & Celebrations
                  </p>
                </div>
                <div className="space-y-4">
                  {data.majorFeasts.map((feast, idx) => (
                    <div 
                      key={idx} 
                      className={`p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center gap-4`}
                    >
                      <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                      <span className={`text-xl md:text-2xl font-bold ${styles.text}`}>
                        {feast}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 2: Daily Commemorations */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4 opacity-40">
                <span className="text-xl">📜</span>
                <p className={`${styles.muted} text-[10px] font-bold uppercase tracking-[0.4em]`}>
                  Daily Commemorations
                </p>
              </div>
              
              {data?.commemorations && data.commemorations.length > 0 ? (
                <ul className="space-y-5">
                  {data.commemorations.map((event, idx) => (
                    <li key={idx} className="flex gap-4 items-start animate-in fade-in slide-in-from-left-2 duration-300">
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                      <span className={`text-lg md:text-xl font-medium leading-relaxed ${styles.text} opacity-80`}>
                        {event}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                !data?.majorFeasts.length && <p className={`${styles.muted} italic`}>No specific commemorations found.</p>
              )}
            </div>
          </div>
        </div>

        {/* Calendar Panel */}
        <div className={`w-full lg:w-96 p-8 rounded-sm border ${styles.border} ${styles.secondary} shadow-2xl sticky top-8`}>
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={handlePrevMonth} 
              className="w-10 h-10 flex items-center justify-center hover:bg-amber-500/10 rounded-md transition text-amber-500 border border-amber-500/20"
            >
              ‹
            </button>
            <span className={`text-sm font-bold ${styles.text} uppercase tracking-[0.2em]`}>
              {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button 
              onClick={handleNextMonth} 
              className="w-10 h-10 flex items-center justify-center hover:bg-amber-500/10 rounded-md transition text-amber-500 border border-amber-500/20"
            >
              ›
            </button>
          </div>

          <div className="grid grid-cols-7 gap-y-4 text-center mb-6">
            {dayNames.map(d => (
              <span key={d} className={`text-[10px] font-bold uppercase tracking-wider ${styles.muted} opacity-60`}>
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center place-items-center">
            {renderCalendar()}
          </div>
          
          <button 
            onClick={() => {
              const now = new Date();
              setSelectedDate(now);
              setViewDate(now);
            }}
            className={`mt-8 w-full py-3 text-[10px] font-bold uppercase tracking-[0.2em] border ${styles.border} ${styles.text} hover:bg-amber-500 hover:text-neutral-950 transition-all rounded-sm`}
          >
            Go To Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default Synaxarium;
