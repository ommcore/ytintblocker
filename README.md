# Focus Mode Extension

A modern, minimalist Chrome and Edge browser extension built with React, TypeScript, and TailwindCSS (v4) under Manifest V3. Focus Mode helps you take back control of your attention by blocking algorithmic feeds on YouTube and Instagram while maintaining access to intentional usage features.

## Philosophy
Search for what you need, but never be exposed to infinite scrolling feeds. Your attention is yours.

## Features
- **YouTube Feed Blocking:** Removes Homepage recommendations, Shorts, Trending, and the related video sidebar. Replaces them with the Focus Dashboard.
- **Instagram Blocking:** Blocks the Home Feed, Explore page, and Reels, while allowing DMs and Profile visits.
- **Focus Dashboard:** Tracks daily study streaks, daily goals, blocked count, and provides a direct YouTube search fallback.
- **Strict Mode:** Optional password-protection via settings to prevent disabling the extension when tempted.
- **Emergency 5-Min Unlock:** A 10-second countdown button to temporarily lift the block if absolutely necessary.

## Tech Stack
- React 18 & TypeScript
- Vite + @crxjs/vite-plugin (Manifest V3)
- Tailwind CSS v4
- Chrome Storage API
- Lucide React (Icons)

## Installation & Build Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Development & Build
1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. To start the development server (HMR supported for popup/options):
   ```bash
   npm run dev
   ```
4. To build for production:
   ```bash
   npm run build
   ```

### Loading the Extension in Chrome/Edge
1. Build the extension using `npm run build`. This generates a `dist` folder.
2. Open your browser and navigate to the extensions page:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. Enable **Developer Mode** (usually a toggle in the top right corner).
4. Click on **Load unpacked**.
5. Select the `dist` folder located in your project directory.
6. The Focus Mode extension should now be active! You can click the extension icon to view the popup dashboard, or right-click to access Settings.
