# Instagram Clone

A modern Instagram Web UI clone built with **React 19** and **Vite**, featuring an interactive home feed, followed-only stories viewer, direct messages, explore grid, profile view, search and notification drawers, post creation, and light/dark appearance switching.

![Instagram Clone Preview](./src/assets/Sample.png)

## Features

- **Authentic Instagram Web Layout**: Responsive three-column desktop layout (navigation sidebar, stories + feed, and **Your suggestions** rail), compact tablet icon rail, and mobile top/bottom bars.
- **Followed-Only Stories Logic**: Stories dynamically display only accounts you follow. Following someone in **Your suggestions** immediately adds their story to the Stories bar, and unfollowing removes it.
- **Interactive Story Viewer**: Full-screen story modal with progress bars, play/pause on hold, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and seen-ring tracking.
- **Rich Feed Posts**:
  - Double-click media to like with a center heart-burst animation
  - Like, bookmark/save, and share actions
  - Clickable `#hashtags` to filter the feed
  - Inline comment previews, comment likes, two-column Post Detail modal, and **"Add a comment..."** composer
- **Direct Messages**: Floating bottom-right **Messages** pill and a full DM inbox view for reading and sending messages.
- **Create Post Modal**: Choose from bundled photos or upload an image from your device with a custom caption.
- **Search & Notifications Drawers**: Slide-over search for filtering accounts and posts, plus an activity feed built from post comments.
- **Profile & Explore**: 3-column photo grids with hover like/comment overlays and **Posts / Saved** tabs on the profile page.
- **Light & Dark Mode**: Switch appearance anytime from the sidebar **More** menu.

## Tech Stack

- **React** (`^19.2.8`)
- **Vite** (`^8.2.2`)
- **Bootstrap Icons** (`1.13.1`)
- **ESLint** (`^10.9.0`)

## Project Structure

```text
Instagram-Clone/
├── public/
│   └── favicon.webp
├── src/
│   ├── assets/                 # Photos, avatars, logos, and Sample.png preview
│   ├── data/
│   │   └── instagramData.js    # Bundled profile, stories, posts, suggestions, and DMs
│   ├── utils/
│   │   └── format.jsx          # Relative timestamps, hashtag parser, asset helpers
│   ├── App.css
│   ├── App.jsx
│   ├── CreatePostModal.jsx
│   ├── ExploreView.jsx
│   ├── Feed.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── MessagesView.jsx
│   ├── PhotoGrid.jsx
│   ├── Post.jsx
│   ├── PostModal.jsx
│   ├── ProfileView.jsx
│   ├── Sidebar.jsx
│   ├── SideDrawer.jsx
│   ├── Stories.jsx
│   ├── StoryModal.jsx
│   └── Suggestion.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

### Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd Instagram-Clone
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on `http://localhost:5173` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files |