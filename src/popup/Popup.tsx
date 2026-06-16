import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Activity, Clock, ShieldAlert, Zap } from 'lucide-react';
import { storage } from '../utils/storage';
import type { AppStats } from '../utils/storage';
import browser from 'webextension-polyfill';

export const Popup: FC = () => {
  const [stats, setStats] = useState<AppStats | null>(null);

  useEffect(() => {
    storage.getStats().then(setStats);
  }, []);

  const openOptions = () => {
    if (browser.runtime.openOptionsPage) {
      browser.runtime.openOptionsPage();
    } else {
      window.open(browser.runtime.getURL('options.html'));
    }
  };

  if (!stats) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6 bg-surface border border-border rounded-lg shadow-2xl flex flex-col gap-6 w-full max-w-sm mx-auto">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          <h1 className="text-xl font-semibold tracking-tight text-primary">Focus Mode</h1>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-background p-4 rounded-lg border border-border flex flex-col items-center justify-center gap-1">
          <ShieldAlert className="w-5 h-5 text-red-400 mb-1" />
          <span className="text-2xl font-bold text-primary">{stats.blocksToday}</span>
          <span className="text-xs text-secondary uppercase tracking-wider">Blocks Today</span>
        </div>
        <div className="bg-background p-4 rounded-lg border border-border flex flex-col items-center justify-center gap-1">
          <Clock className="w-5 h-5 text-green-400 mb-1" />
          <span className="text-2xl font-bold text-primary">{Math.round(stats.timeSavedToday / 60)}m</span>
          <span className="text-xs text-secondary uppercase tracking-wider">Time Saved</span>
        </div>
        <div className="col-span-2 bg-background p-4 rounded-lg border border-border flex flex-col items-center justify-center gap-1">
          <Activity className="w-5 h-5 text-orange-400 mb-1" />
          <span className="text-2xl font-bold text-primary">{stats.studyStreak} Days</span>
          <span className="text-xs text-secondary uppercase tracking-wider">Study Streak</span>
        </div>
      </div>

      <button 
        onClick={openOptions}
        className="mt-2 w-full py-2 px-4 bg-border hover:bg-[#333] transition-colors rounded text-sm font-medium text-primary flex items-center justify-center gap-2"
      >
        Open Settings
      </button>
    </div>
  );
};
