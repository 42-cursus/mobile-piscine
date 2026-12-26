# mobile-piscine

> Mobile development piscine: 6 modules with Expo and React Native.

42 school project (cursus).

## Overview

Expo + React Native + TypeScript. Modules 00–03 use Expo 55 (React Native 0.83); modules 04–05 use Expo 57 (React Native 0.86) with Supabase.

| # | Module | Focus | Project |
|---|--------|-------|---------|
| **00** | Introduction to Mobile Development | Basic display, hello world, calculator UI | `calculator_app` |
| **01** | Structure and Logic | BottomBar, TopBar navigation | `weather_app` |
| **02** | API and Data Management | GPS, Open-Meteo API integration | `medium_weather_app` |
| **03** | Design | Styling, charts, polished UI | `advanced_weather_app` |
| **04** | Auth and Database | OAuth, Supabase CRUD | `diary_app` |
| **05** | Manage Data and Display | Stats, calendar view | `advanced_diary_app` |

Modules 01–03 build incrementally on the **weather app**. Modules 04–05 build on the **diary app**.

### Apps

**Calculator App** (`mobileModule00`) — basic calculator UI with mathjs evaluation and haptic feedback.

**Weather App** (`mobileModule01` → `mobileModule02` → `mobileModule03`) — evolves from basic tab navigation to GPS-powered Open-Meteo API integration to polished design with SVG charts, gradients, and blur effects.

**Diary App** (`mobileModule04` → `mobileModule05`) — OAuth login with Supabase, AES-encrypted journal entries, secure storage. Gains calendar view, entry stats, and a dashboard. Uses Expo 57.

## Build / Setup

```bash
git clone https://github.com/42-cursus/mobile-piscine.git
cd mobile-piscine/mobileModule0X/<project_name>
npm install
npx expo start
```

The diary apps (modules 04 and 05) read `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the environment.

### Requirements
- Node.js
- npm 11+
- Expo Go app (physical device) or Android/iOS simulator

## Structure

```
mobileModule00/   ex00, ex01, ex02, calculator_app
mobileModule01/   weather_app
mobileModule02/   medium_weather_app
mobileModule03/   advanced_weather_app
mobileModule04/   diary_app
mobileModule05/   advanced_diary_app
lessons/          learning notes
scripts/          helper scripts
```
