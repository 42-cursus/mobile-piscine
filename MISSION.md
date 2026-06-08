# Mission: React Context

## Why
I need to share the search `query` state from the root layout (`_layout.tsx`) down to all three tab screens ("Currently", "Today", "Weekly") in my Expo weather app — without prop-drilling through `NativeTabs` internals.

## Success looks like
- I can write a `WeatherContext` that holds `query` and `setQuery`
- The layout wraps the tabs in `<WeatherContext.Provider>`
- Each tab screen reads `query` via `useContext(WeatherContext)` and displays `"{tabName}: {query}"`
- When the geolocation button fires, the same mechanism shows the resolved value in all tabs

## Constraints
- Using Expo Router with `expo-router/unstable-native-tabs`
- React Native, not plain React DOM
- I want to learn *why* Context works the way it does, not just copy-paste a snippet

## Out of scope
- Third-party state management (Zustand, Jotai, Redux) — I'll learn the built-in mechanism first
- Context performance optimisations (useMemo, splitting contexts) — save for a follow-up lesson
