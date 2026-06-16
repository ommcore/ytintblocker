import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { storage } from '../utils/storage';
import type { AppSettings } from '../utils/storage';
import { Lock, Settings2 } from 'lucide-react';

export const Options: FC = () => {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [passwordInput, setPasswordInput] = useState('');

  useEffect(() => {
    storage.getSettings().then(setSettings);
  }, []);

  const saveSettings = async (newSettings: Partial<AppSettings>) => {
    await storage.setSettings(newSettings);
    setSettings(prev => prev ? { ...prev, ...newSettings } : null);
  };

  if (!settings) return <div className="p-8">Loading settings...</div>;

  const toggleStrictMode = async () => {
    if (settings.strictMode) {
      if (passwordInput === settings.strictModePassword) {
        await saveSettings({ strictMode: false, strictModePassword: '' });
        setPasswordInput('');
        alert('Strict mode disabled.');
      } else {
        alert('Incorrect password.');
      }
    } else {
      if (passwordInput.length < 4) {
        alert('Password must be at least 4 characters.');
        return;
      }
      await saveSettings({ strictMode: true, strictModePassword: passwordInput });
      setPasswordInput('');
      alert('Strict mode enabled.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
        <Settings2 className="w-8 h-8 text-accent" />
        <h1 className="text-3xl font-semibold tracking-tight">Focus Mode Settings</h1>
      </div>

      <div className="space-y-8">
        <section className="bg-surface p-6 rounded-lg border border-border">
          <h2 className="text-xl font-medium mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-red-400" />
            Strict Mode
          </h2>
          <p className="text-secondary mb-4 text-sm">
            Strict mode requires a password to disable the extension or access settings.
          </p>

          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3">
              <input 
                type="checkbox" 
                checked={settings.strictMode} 
                onChange={() => {}} // Controlled by the button below
                disabled
                className="w-4 h-4 rounded border-border bg-background text-accent focus:ring-accent"
              />
              <span className="text-primary">{settings.strictMode ? 'Strict Mode is ON' : 'Strict Mode is OFF'}</span>
            </label>

            <div className="flex gap-2 mt-2">
              <input 
                type="password" 
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                placeholder={settings.strictMode ? "Enter password to disable" : "Create password to enable"}
                className="bg-background border border-border rounded px-3 py-2 text-sm w-64 focus:outline-none focus:border-accent"
              />
              <button 
                onClick={toggleStrictMode}
                className="px-4 py-2 bg-accent text-white rounded text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                {settings.strictMode ? 'Disable Strict Mode' : 'Enable Strict Mode'}
              </button>
            </div>
          </div>
        </section>

        <section className="bg-surface p-6 rounded-lg border border-border">
          <h2 className="text-xl font-medium mb-4">Daily Goals</h2>
          <div className="flex items-center gap-4">
            <label className="text-sm text-secondary">Target focus time (minutes):</label>
            <input 
              type="number" 
              value={settings.dailyGoal}
              onChange={e => saveSettings({ dailyGoal: Number(e.target.value) })}
              className="bg-background border border-border rounded px-3 py-2 text-sm w-24 focus:outline-none focus:border-accent"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
