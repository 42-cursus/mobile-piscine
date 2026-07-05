<div align="center">
    <h1>• 42 Mobile Piscine •</h1>
    <sub>42 school mobile development piscine — 6 modules, Expo + React Native</sub>
    <br><br>
    <img src="https://img.shields.io/badge/Expo-55-000020?style=for-the-badge&logo=expo&logoColor=D9E0EE&labelColor=000000">
    <img src="https://img.shields.io/badge/React_Native-0.83-61DAFB?style=for-the-badge&logo=react&logoColor=D9E0EE&labelColor=000000">
    <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=D9E0EE&labelColor=000000">
    <br>
    <img src="https://img.shields.io/badge/Supabase-2.11-3FCF8E?style=for-the-badge&logo=supabase&logoColor=D9E0EE&labelColor=000000">
    <img src="https://img.shields.io/badge/Firebase-Auth-orange?style=for-the-badge&logo=firebase&logoColor=D9E0EE&labelColor=000000">
    <img src="https://img.shields.io/badge/42-School-0000FF?style=for-the-badge&logo=42&logoColor=D9E0EE&labelColor=000000">
    <br><br>
    <a href="#modules">Modules</a>
    ·
    <a href="#apps">Apps</a>
    ·
    <a href="#installation">Installation</a>
</div>

<br>

<div align="center">
    <h2 id="modules">• modules •</h2>
</div>

| # | Module | Focus | Project |
|---|--------|-------|---------|
| **00** | Introduction to Mobile Development | Basic display, hello world, calculator UI | `calculator_app` |
| **01** | Structure and Logic | BottomBar, TopBar navigation | `weather_app` |
| **02** | API and Data Management | GPS, Open-Meteo API integration | `medium_weather_app` |
| **03** | Design | Styling, charts, polished UI | `advanced_weather_app` |
| **04** | Auth and Database | OAuth, Firebase/Supabase CRUD | `diary_app` |
| **05** | Manage Data and Display | Stats, calendar view | `advanced_diary_app` |

Modules 01–03 build incrementally on the **weather app**. Modules 04–05 build on the **diary app**.

<br>

<div align="center">
    <h2 id="apps">• apps •</h2>
</div>

**Weather App** — geolocation-based weather with tabbed views (Currently, Today, Weekly), built with Expo Router and `unstable-native-tabs`.

**Diary App** — authenticated journal with OAuth login, encrypted entries (AES), calendar view, and stats dashboard. Uses Supabase for backend.

<br>

<div align="center">
    <h2 id="installation">• installation •</h2>
</div>

```bash
# Clone and enter a module
git clone <module-repo-url>
cd mobileModule0X/project_name

# Install dependencies
npm install

# Start development server
npx expo start
```

### Requirements
- Node.js 18+
- npm 11+
- Expo Go app (physical device) or Android/iOS simulator

<br>

<div align="center">
    <h2 id="rules">• rules •</h2>
</div>

- **One repo per module** — each `mobileModule0X` is a separate turn-in, not a monorepo
- **Exact folder names** — directory and project names must match the subject
- **Copy forward** — modules build on each other; rename the app each iteration
- **Clean up** — remove non-turn-in files before pushing
