# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Sous Chef Companion is a web app for the Gambit AI cooking assistant device. It provides remote monitoring, recipe history, cooking analytics, and user preferences for an AI-powered cooking experience.

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Run production build
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **React**: 19.x

## Architecture

This is a fresh Next.js App Router project. The planned architecture (from README.md):

```
/app
  /dashboard          # Live cooking view with thermal/RGB feeds
  /history            # Past cooking sessions
  /stats              # Analytics & insights
  /social             # Community features
  /recipes            # Saved & imported recipes
  /settings           # Preferences & device management

/components
  /ThermalViewer      # Real-time thermal camera feed
  /RecipeCard         # Reusable recipe display
  /CookingTimer       # Active session countdown
  /StatsChart         # Cooking analytics charts

/lib
  /supabase           # Backend with real-time subscriptions
  /ai                 # Recipe parsing & suggestions

/hooks
  /useLiveCooking     # WebSocket connection to Gambit device
  /useRecipeHistory   # Past sessions
  /useCookingStats    # Analytics
```

## Path Aliases

`@/*` maps to the project root (e.g., `@/components/Button`).
