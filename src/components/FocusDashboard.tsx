import { useEffect, useState } from 'react';
import type { FormEvent, FC } from 'react';
import { Target, Search, LockOpen, CheckCircle } from 'lucide-react';
import { storage } from '../utils/storage';
import type { AppStats, AppSettings } from '../utils/storage';

interface FocusDashboardProps {
  platform: 'youtube' | 'instagram';
  onUnlock: () => void;
}

export const FocusDashboard: FC<FocusDashboardProps> = ({ platform, onUnlock }) => {
  const [stats, setStats] = useState<AppStats | null>(null);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [unlockCountdown, setUnlockCountdown] = useState<number | null>(null);

  useEffect(() => {
    storage.getStats().then(setStats);
    storage.getSettings().then(setSettings);
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get('q');
    if (query) {
      window.location.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(query.toString())}`;
    }
  };

  const handleUnlockClick = () => {
    if (unlockCountdown !== null) return;
    setUnlockCountdown(10);
  };

  useEffect(() => {
    if (unlockCountdown === null) return;
    if (unlockCountdown === 0) {
      onUnlock();
      return;
    }
    const timer = setTimeout(() => {
      setUnlockCountdown(prev => prev! - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [unlockCountdown, onUnlock]);

  if (!stats || !settings) return null;

  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="fixed inset-0 z-[2147483647] bg-background text-primary flex items-center justify-center font-sans antialiased">
      <div className="max-w-2xl w-full p-8 flex flex-col items-center text-center space-y-12">
        
        {/* Header / Date */}
        <div className="space-y-2">
          <p className="text-secondary text-sm tracking-widest uppercase">{dateStr}</p>
          <h1 className="text-4xl font-semibold tracking-tight">
            {platform === 'youtube' ? 'Feed Blocked.' : 'Instagram Feed Blocked.'}
          </h1>
          <p className="text-secondary text-lg">
            {platform === 'youtube' 
              ? 'Use Search to find specific videos.' 
              : 'DMs and Profiles are still available.'}
          </p>
        </div>

        {/* Action Area */}
        {platform === 'youtube' && (
          <form onSubmit={handleSearch} className="w-full max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
            <input 
              name="q"
              type="text" 
              placeholder="Search YouTube..." 
              autoFocus
              className="w-full bg-surface border border-border rounded-full py-4 pl-12 pr-6 text-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary placeholder-secondary"
            />
          </form>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 w-full max-w-lg">
          <div className="bg-surface p-6 rounded-2xl border border-border flex flex-col items-center gap-2">
            <Target className="w-6 h-6 text-accent" />
            <div className="text-3xl font-bold">{settings.dailyGoal}m</div>
            <div className="text-xs text-secondary uppercase tracking-wider">Daily Goal</div>
          </div>
          <div className="bg-surface p-6 rounded-2xl border border-border flex flex-col items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <div className="text-3xl font-bold">{stats.studyStreak}</div>
            <div className="text-xs text-secondary uppercase tracking-wider">Day Streak</div>
          </div>
        </div>

        {/* Motivational Quote */}
        <blockquote className="text-xl text-secondary italic font-light max-w-lg">
          "Your attention is your most valuable asset. Don't let an algorithm spend it for you."
        </blockquote>

        {/* Unlock Button */}
        <div className="pt-8">
          <button 
            onClick={handleUnlockClick}
            disabled={unlockCountdown !== null}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
              unlockCountdown !== null 
                ? 'bg-border text-secondary cursor-not-allowed' 
                : 'bg-surface border border-border text-secondary hover:text-primary hover:border-secondary'
            }`}
          >
            <LockOpen className="w-4 h-4" />
            {unlockCountdown !== null 
              ? `Unlocking in ${unlockCountdown}s... Are you sure?`
              : 'Unlock for 5 Minutes'}
          </button>
        </div>
      </div>
    </div>
  );
};
