
import React from 'react';
import { useBible } from '../BibleProvider';
import { Theme, Language } from '../types';
import { THEMES } from '../constants';
import { Palette, Check, Sparkles } from 'lucide-react';

const ThemeSelector: React.FC = () => {
  const { theme, setTheme, t, language } = useBible();
  const styles = THEMES[theme];
  const isRtl = language === Language.ARABIC;

  const options = [
    { 
      id: Theme.LIGHT_BLUE, 
      label: 'Studio Silver & Sapphire', 
      desc: 'Clean, airy, and high contrast for daytime study and scholarly reading.',
      previewBg: 'bg-[#f8fafc]',
      accentColor: '#3b82f6',
      textColor: 'text-slate-900',
      finish: 'Silver Anodized'
    },
    { 
      id: Theme.DARK_BLUE, 
      label: 'Midnight Titanium', 
      desc: 'Deep titanium oceanic dark tones engineered for low-light comfort.',
      previewBg: 'bg-[#0f172a]',
      accentColor: '#60a5fa',
      textColor: 'text-slate-100',
      finish: 'Blue Titanium'
    },
    { 
      id: Theme.BLACK_GOLD, 
      label: 'Space Black & Gold', 
      desc: 'Liturgical gold accents atop a matte space black canvas.',
      previewBg: 'bg-[#0a0a0a]',
      accentColor: '#f59e0b',
      textColor: 'text-neutral-100',
      finish: 'Black PVD Gold'
    },
    { 
      id: Theme.PARCHMENT, 
      label: 'Starlight Parchment', 
      desc: 'Warm ancient manuscript tone with amber illuminated styling.',
      previewBg: 'bg-[#f7f2e7]',
      accentColor: '#b45309',
      textColor: 'text-[#2a241e]',
      finish: 'Vellum Warmth'
    },
    { 
      id: Theme.MONASTERY, 
      label: 'Natural Titanium Stone', 
      desc: 'Tactile limestone palette inspired by desert monastic sanctuaries.',
      previewBg: 'bg-[#e2e8f0]',
      accentColor: '#475569',
      textColor: 'text-slate-900',
      finish: 'Natural Matte'
    },
    { 
      id: Theme.CRIMSON, 
      label: 'Imperial Velvet Crimson', 
      desc: 'Deep royal liturgical ruby with glowing warm gold highlights.',
      previewBg: 'bg-[#1e080b]',
      accentColor: '#fbbf24',
      textColor: 'text-rose-100',
      finish: 'Imperial Ruby'
    },
    { 
      id: Theme.MIDNIGHT, 
      label: 'Pure Obsidian OLED', 
      desc: 'Absolute 0-nit black optimized for OLED screens and midnight vigil prayers.',
      previewBg: 'bg-[#000000]',
      accentColor: '#e4e4e7',
      textColor: 'text-white',
      finish: 'Diamond Obsidian'
    },
  ];

  return (
    <div className={`p-6 sm:p-8 md:p-12 max-w-5xl mx-auto w-full space-y-10 min-h-screen ${isRtl ? 'rtl font-arabic' : 'ltr font-coptic'}`}>
      <div className="text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 mx-auto flex items-center justify-center text-neutral-950 shadow-md shadow-amber-500/20 mb-2">
          <Palette className="w-6 h-6" />
        </div>
        <h2 className={`text-3xl sm:text-4xl font-bold ${styles.text} tracking-tight font-coptic`}>
          {t('themes')}
        </h2>
        <p className={`${styles.muted} tracking-widest uppercase text-[11px] font-bold opacity-70 font-sans`}>
          Apple Studio Finishes & Lighting Modes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {options.map(opt => {
          const isActive = theme === opt.id;
          const optStyles = THEMES[opt.id];
          
          return (
            <button
              key={opt.id}
              onClick={() => setTheme(opt.id)}
              className={`flex flex-col text-left p-5 rounded-3xl border transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden ${
                isActive 
                  ? `border-amber-500 shadow-[0_8px_30px_rgba(245,158,11,0.18)] bg-amber-500/5` 
                  : `${styles.cardBg} ${styles.border} hover:border-amber-500/40`
              }`}
            >
              {/* Active Golden Glow Accent */}
              {isActive && (
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />
              )}

              {/* Theme Realistic Apple Finish Preview */}
              <div className={`w-full aspect-[16/10] rounded-2xl border border-black/10 dark:border-white/10 mb-4 overflow-hidden ${opt.previewBg} p-3.5 flex flex-col justify-between shadow-inner relative group-hover:scale-[0.98] transition-transform`}>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10 text-neutral-400">
                    {opt.finish}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-2 w-3/4 rounded-full bg-current opacity-40" />
                  <div className="h-1.5 w-1/2 rounded-full bg-current opacity-25" />
                  <div className="h-1.5 w-2/3 rounded-full bg-current opacity-25" />
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5">
                  <span className="text-[10px] font-bold" style={{ color: opt.accentColor }}>
                    ✦ Coptic Sacred
                  </span>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: opt.accentColor }} />
                </div>
              </div>
              
              <div className="px-1 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-base font-bold ${styles.text} font-coptic`}>
                      {opt.label}
                    </span>
                    {isActive && (
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center text-xs font-bold shadow-sm">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <p className={`${styles.muted} text-xs leading-relaxed opacity-75 font-sans`}>
                    {opt.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-500">
                  <span>{isActive ? 'Active Finish' : 'Apply Finish'}</span>
                  <span>{isActive ? '●' : '→'}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSelector;
