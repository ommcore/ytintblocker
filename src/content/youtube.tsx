
import { createRoot } from 'react-dom/client';
import { FocusDashboard } from '../components/FocusDashboard';
import { storage } from '../utils/storage';
import '../styles/index.css';
import './youtube.css';

const BLOCKED_ROUTES = [
  /^\/$/,
  /^\/feed\/explore/,
  /^\/feed\/trending/,
  /^\/feed\/subscriptions/,
  /^\/shorts/,
];


let dashboardContainer: HTMLDivElement | null = null;
let isUnlocked = false;
let unlockTimeout: number | null = null;

const ensureBody = (): Promise<void> => {
  return new Promise((resolve) => {
    if (document.body) return resolve();
    const observer = new MutationObserver(() => {
      if (document.body) {
        observer.disconnect();
        resolve();
      }
    });
    observer.observe(document.documentElement, { childList: true });
  });
};

const checkRoute = async () => {
  await ensureBody();
  if (isUnlocked) return;

  const path = window.location.pathname;
  const isBlocked = BLOCKED_ROUTES.some(regex => regex.test(path));

  if (isBlocked) {
    // Record block stat
    const stats = await storage.getStats();
    await storage.setStats({ 
      youtubeBlocks: stats.youtubeBlocks + 1,
      blocksToday: stats.blocksToday + 1
    });

    if (!dashboardContainer) {
      dashboardContainer = document.createElement('div');
      dashboardContainer.id = 'focus-mode-dashboard-root';
      document.body.appendChild(dashboardContainer);
      
      const root = createRoot(dashboardContainer);
      root.render(
        <FocusDashboard 
          platform="youtube" 
          onUnlock={() => {
            isUnlocked = true;
            if (dashboardContainer) dashboardContainer.style.display = 'none';
            document.body.style.overflow = '';
            
            // 5 minutes unlock
            if (unlockTimeout) clearTimeout(unlockTimeout);
            unlockTimeout = window.setTimeout(() => {
              isUnlocked = false;
              checkRoute();
            }, 5 * 60 * 1000);
          }} 
        />
      );
    }
    dashboardContainer.style.display = 'block';
    document.body.style.overflow = 'hidden'; // prevent scrolling original body
  } else {
    if (dashboardContainer) {
      dashboardContainer.style.display = 'none';
    }
    document.body.style.overflow = '';
  }
};

let lastUrl = location.href;
setInterval(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    checkRoute();
  }
}, 500);

ensureBody().then(() => checkRoute());
