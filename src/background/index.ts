import browser from 'webextension-polyfill';
import { storage } from '../utils/storage';

browser.runtime.onInstalled.addListener(() => {
  console.log('Focus Mode extension installed.');
  // Initialize alarms for daily reset
  browser.alarms.create('dailyReset', {
    periodInMinutes: 1440, // 24 hours
  });
});

browser.alarms.onAlarm.addListener(async (alarm: any) => {
  if (alarm.name === 'dailyReset') {
    const stats = await storage.getStats();
    
    // Reset stats but keep streak if blocks were made (basic logic)
    const newStreak = stats.blocksToday > 0 ? stats.studyStreak + 1 : 0;
    
    await storage.setStats({
      blocksToday: 0,
      timeSavedToday: 0,
      youtubeBlocks: 0,
      instagramBlocks: 0,
      studyStreak: newStreak,
      lastReset: Date.now(),
    });
  }
});
