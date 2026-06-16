import browser from 'webextension-polyfill';

export interface AppStats {
  blocksToday: number;
  timeSavedToday: number; // in seconds
  youtubeBlocks: number;
  instagramBlocks: number;
  studyStreak: number;
  lastReset: number;
}

export interface AppSettings {
  strictMode: boolean;
  strictModePassword?: string;
  dailyGoal: number; // in minutes
}

export interface Unlocks {
  youtubeUnlockUntil: number; // timestamp
  instagramUnlockUntil: number; // timestamp
}

export const defaultStats: AppStats = {
  blocksToday: 0,
  timeSavedToday: 0,
  youtubeBlocks: 0,
  instagramBlocks: 0,
  studyStreak: 0,
  lastReset: Date.now(),
};

export const defaultSettings: AppSettings = {
  strictMode: false,
  dailyGoal: 120,
};

export const defaultUnlocks: Unlocks = {
  youtubeUnlockUntil: 0,
  instagramUnlockUntil: 0,
};

export const storage = {
  async getStats(): Promise<AppStats> {
    const data = await browser.storage.local.get('stats');
    return { ...defaultStats, ...(data.stats || {}) };
  },
  async setStats(stats: Partial<AppStats>) {
    const current = await this.getStats();
    await browser.storage.local.set({ stats: { ...current, ...stats } });
  },
  async getSettings(): Promise<AppSettings> {
    const data = await browser.storage.local.get('settings');
    return { ...defaultSettings, ...(data.settings || {}) };
  },
  async setSettings(settings: Partial<AppSettings>) {
    const current = await this.getSettings();
    await browser.storage.local.set({ settings: { ...current, ...settings } });
  },
  async getUnlocks(): Promise<Unlocks> {
    const data = await browser.storage.local.get('unlocks');
    return { ...defaultUnlocks, ...(data.unlocks || {}) };
  },
  async setUnlocks(unlocks: Partial<Unlocks>) {
    const current = await this.getUnlocks();
    await browser.storage.local.set({ unlocks: { ...current, ...unlocks } });
  },
};
