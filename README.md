# Swiss Matching – Frontend

Modern web application for creating, managing, and sharing **Swiss-system chess tournaments**.

This is the **frontend** repository built with **SolidJS**.  
The backend (API, data storage, Swiss pairing logic) lives in a separate repository: [Swiss Matching Backend](https://github.com/RoJac88/swiss-matching)

## Features

- 🏆 Create and manage **Swiss-system** chess tournaments
- ♟ Fetch player data from **FIDE** using ID (ratings, titles, stats)
- 👥 Register custom players and support **late joins** / withdrawals
- 📊 Automatic pairings, result entry, and real-time standings
- 🔗 Public tournament pages with shareable links (pairings, results, standings)
- 🔒 Authentication: only registered users can create/edit tournaments (creator-only edit permissions)
- 👀 Guests can browse any public tournament as a preview
- Persistent player database: reuse previously registered players across tournaments
- Responsive dark-themed UI with chess flair

## Tech Stack

- **Framework**: [SolidJS](https://www.solidjs.com/) (TypeScript)
- **Routing**: [@solidjs/router](https://github.com/solidjs/solid-router)
- **UI Components**: [Kobalte](https://kobalte.dev/) (accessible, unstyled primitives)
- **Styling**: Vanilla CSS + CSS Modules (dark theme with chess-inspired accents)
- **Icons**: [solid-icons](https://github.com/solid-icons/solid-icons)
- **State / Data Fetching**: SolidJS built-in `createResource`, context providers
- **Build Tool**: Vite

## Screenshots

TODO

## Live Demo

TODO

## Quick Start

### Prerequisites

- Node.js ≥ 18
- pnpm (recommended) or npm/yarn

### Development

```bash
# 1. Clone the repo
git clone https://github.com/RoJac88/swiss-matching-fe
cd swiss-matching-fe

# 2. Install dependencies
pnpm install
# or npm install
# or yarn install

# 3. Start development server
pnpm dev
# or npm run dev
# or yarn dev

# → Open http://localhost:3000
