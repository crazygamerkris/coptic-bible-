
import React, { useState } from 'react';
import { useBible } from '../BibleProvider';
import { THEMES } from '../constants';
import { auth } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { theme, t } = useBible();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const styles = THEMES[theme];

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className={`w-full max-w-md p-0 overflow-hidden rounded-3xl border shadow-2xl ${styles.secondary} ${styles.border} animate-in zoom-in-95 duration-200`}>
        
        {/* Tab Header */}
        <div className={`flex border-b ${styles.border}`}>
          <button 
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-5 text-sm font-bold transition-all relative ${isLogin ? styles.text : `${styles.muted} opacity-50 hover:opacity-100`}`}
          >
            {t('signIn')}
            {isLogin && <div className={`absolute bottom-0 left-0 right-0 h-1 bg-${styles.primary} rounded-t-full shadow-[0_-4px_10px_rgba(0,0,0,0.1)]`} />}
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-5 text-sm font-bold transition-all relative ${!isLogin ? styles.text : `${styles.muted} opacity-50 hover:opacity-100`}`}
          >
            {t('createAccount')}
            {!isLogin && <div className={`absolute bottom-0 left-0 right-0 h-1 bg-${styles.primary} rounded-t-full shadow-[0_-4px_10px_rgba(0,0,0,0.1)]`} />}
          </button>
          <button 
            onClick={onClose} 
            className={`px-6 py-5 text-xl transition-colors hover:text-red-500 ${styles.muted}`}
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${styles.muted}`}>{t('email')}</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-4 py-3.5 rounded-xl border focus:ring-2 outline-none transition-all placeholder:opacity-30 ${styles.secondary} ${styles.border} ${styles.text}`}
              />
            </div>
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${styles.muted}`}>{t('password')}</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-3.5 rounded-xl border focus:ring-2 outline-none transition-all placeholder:opacity-30 ${styles.secondary} ${styles.border} ${styles.text}`}
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-red-500 text-xs font-medium text-center">{error}</p>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-4 mt-2 rounded-xl font-bold text-white shadow-lg transition-all bg-${styles.primary} hover:brightness-110 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2`}
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                isLogin ? t('signIn') : t('createAccount')
              )}
            </button>
          </form>

          <p className={`mt-8 text-center text-xs leading-relaxed ${styles.muted} opacity-60`}>
            {isLogin 
              ? "Signing in will restore your bookmarks and reading progress from the cloud." 
              : "Creating an account allows you to sync your Bible study progress across all your devices."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
