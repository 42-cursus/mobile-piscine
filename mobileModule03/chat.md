## User

[@requirements.md](file:///home/croy/git/42-mobile/mobileModule03/requirements.md) Can you give me ideas for the background, i dont want to ruin my design it says `Your background should not be duplicated—it should be present once at the base of your
application and visible throughout.`

## Assistant

<thinking>
The user is working on a weather app design project (Module 03) and is asking for ideas about how to implement a background that:
1. Is present once at the base of the application (not duplicated per tab)
2. Covers the entire screen
3. Is visible throughout the app

4. Is relevant to weather conditions

This is a design/architecture question. Let me look at their project structure to understand what they've built so far and give relevant advice.
</thinking>

**Tool Call: Explore weather app structure**
Status: Completed

<task id="ses_143f6f7a6ffeTaGY3NBr6XT2jR" state="completed">
<task_result>
Here is a thorough summary of everything found.

---

## 1. Overall Repository Structure

The root `/home/croy/git/42-mobile` is a curriculum repo with sequential mobile module projects:

```
/home/croy/git/42-mobile/
  AGENTS.md
  GLOSSARY.md
  MISSION.md
  README.md
  RESOURCES.md
  en.subject.pdf
  requirements.md
  .gitignore
  .git/
  .dex/
  .opencode/
  lessons/
    0001-context-provide-and-consume.html
  scripts/
  mobileModule00/
  mobileModule01/
  mobileModule02/
    medium_weather_app/      <-- earlier weather app (ex02)
    en.subject.2.pdf
    requirements.md
  mobileModule03/
    advanced_weather_app/    <-- the target app (ex03)
    en.subject.3.pdf
    requirements.md
  mobileModule04/
    diary_app/
    en.subject.4.pdf
    requirements.md
  mobileModule05/
    advanced_diary_app/
    en.subject.5.pdf
    requirements.md
```

---

## 2. `mobileModule03/advanced_weather_app` -- Full Directory Tree (excluding node_modules and .expo caches)

```
/home/croy/git/42-mobile/mobileModule03/
  en.subject.3.pdf
  requirements.md
  advanced_weather_app/
    .gitignore
    app.json
    expo-env.d.ts
    package.json
    package-lock.json
    tsconfig.json
    assets/
      images/
        favicon.png
        icon.png
        splash-icon.png
    src/
      app/
        _layout.tsx          <-- Root layout: providers + TopBar + AppTabs
        index.tsx             <-- "Currently" tab (home/current weather)
        today.tsx             <-- "Today" tab (hourly forecast)
        weekly.tsx            <-- "Weekly" tab (7-day forecast)
        +not-found.tsx        <-- 404 fallback
      components/
        AppTabs.tsx            <-- Bottom tab navigation (NativeTabs)
        TopBar.tsx             <-- Search bar wrapper with safe area
        SearchLocationInput.tsx <-- TextInput + geolocation button + clear
        CitySuggestions.tsx    <-- Dropdown suggestion list (max 5)
        ErrorMessage.tsx       <-- Error state display
        LoadingShimmer.tsx     <-- Animated shimmer loading text
        WeatherSymbol.tsx      <-- Weather icon mapper (WMO codes -> SF symbols)
        WindArrow.tsx          <-- Wind direction arrow component
      constants/
        theme.ts               <-- Colors, spacing, border radius, font sizes
      contexts/
        LocationContext.tsx    <-- Selected location data
        SearchContext.tsx      <-- Search query string state
        WeatherContext.tsx     <-- Weather data / loading / error state
      hooks/
        useCitySuggestions.ts  <-- Debounced autocomplete from Open-Meteo geocoding
        useWeather.ts          <-- Fetches weather data when location changes
      services/
        geocoding.ts           <-- Open-Meteo Geocoding API client
        weather.ts             <-- Open-Meteo Weather API client + WMO decoder
```

---

## 3. Existing Expo/React Native App -- YES

This is a fully functional Expo app:

- **SDK version:** Expo ~55.0.26
- **React version:** 19.2.0
- **React Native version:** 0.83.6
- **Framework:** [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing) with `"main": "expo-router/entry"` in package.json
- **TypeScript:** Yes, strict mode
- **Entry point:** `src/app/_layout.tsx` (root layout)
- **URL scheme:** `weatherapp`
- **User interface style:** `"dark"` (always dark mode)
- **Plugin list:** `expo-router`, `expo-splash-screen` (blue #208AEF background), `expo-location`
- **Package manager:** npm 11.16.0

Key dependencies:
- `@react-navigation/bottom-tabs` ^7.15.5 (though the app actually uses `expo-router/unstable-native-tabs` for native tab bars)
- `expo-location` for GPS geolocation
- `expo-glass-effect` for iOS glassmorphism cards
- `expo-symbols` for SF Symbols on iOS / Material icons on Android
- `react-native-reanimated` 4.2.1
- `react-native-safe-area-context`
- `react-native-shimmer-text` for loading animations

---

## 4. UI Architecture

### Navigation: Native Bottom Tabs (3 tabs)

The app uses **Expo Router's `NativeTabs`** (from `expo-router/unstable-native-tabs`) rather than the standard `@react-navigation/bottom-tabs` directly:

**`src/app/_layout.tsx`** -- Root layout structure:
```
SafeAreaProvider
  SearchContext.Provider     (query, setQuery)
    LocationContext.Provider  (location, setLocation)
      WeatherContext.Provider  (weather, isLoading, error)
        TopBar                 (search input + geolocation button)
        AppTabs                (NativeTabs with 3 tabs)
```

**`src/components/AppTabs.tsx`** -- Tab configuration:
| Tab      | Route        | Icon (iOS)        | Icon (Android)       |
|----------|-------------|-------------------|----------------------|
| Currently| `index`      | `target`          | `target`             |
| Today    | `today`      | `clock`/`clock.fill` | `today`            |
| Weekly   | `weekly`     | `calendar`        | `calendar_view_week` |

### Screens:

1. **`index.tsx` (Currently)** -- Current conditions view:
   - Hero temperature (120px font)
   - Weather icon + description inline
   - Feels like temperature
   - Wind speed + direction arrow
   - Location (city, region, country)
   - Uses **`expo-glass-effect`** (`GlassView`) on iOS for frosted glass card; solid `View` on Android
   - States: loading (shimmer), error (error message), empty ("Search for a city"), data

2. **`today.tsx` (Today)** -- Hourly forecast:
   - Location card (GlassView)
   - Scrollable list of hours for today only (filtered by current date from API)
   - Each row: time, weather icon, temperature, description, wind speed + direction arrow
   - States: loading, error, empty, data

3. **`weekly.tsx` (Weekly)** -- 7-day forecast:
   - Location card (GlassView)
   - List of 7 days
   - Each row: day name + date, weather icon, description, min temp, max temp
   - States: loading, error, empty, data

### Component Tree:

```
_layout.tsx
  TopBar
    SearchLocationInput      -- TextInput + clear button + geolocation button
      CitySuggestions        -- Dropdown list (max 5) positioned absolutely below input
  AppTabs (NativeTabs)
    index.tsx                -- Currently
      WeatherCard (inline)
        WeatherSymbol
        WindArrow
        LoadingShimmer / ErrorMessage (conditional)
    today.tsx                -- Today
      WeatherSymbol
      WindArrow
      LoadingShimmer / ErrorMessage (conditional)
    weekly.tsx               -- Weekly
      WeatherSymbol
      LoadingShimmer / ErrorMessage (conditional)
```

### State Management:

Three React Contexts, all provided in `_layout.tsx`:
- **`SearchContext`** -- Simply holds the `query` string and `setQuery` setter for the search input
- **`LocationContext`** -- Holds `LocationData | null` (coords + address + label + timestamp) and `setLocation`
- **`WeatherContext`** -- Holds `WeatherData | null`, `isLoading: boolean`, `error: string | null`

### Services/API:

- **Open-Meteo Geocoding API** (`geocoding.ts`): `https://geocoding-api.open-meteo.com/v1/search?name=...&count=5` -- returns up to 5 city suggestions
- **Open-Meteo Weather API** (`weather.ts`): `https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=...&hourly=...&daily=...&timezone=auto`
- Weather codes decoded via `weatherDecode()` using WMO weather code table

---

## 5. Background Implementation

**There is NO background image implementation yet.** This is actually one of the explicit requirements from `requirements.md` (ex01):

> **ex01 (Background):**
> - Relevant background image
> - Covers entire screen
> - Fixed background when switching tabs (not duplicated)

The `requirements.md` also warns:
> "Background should be at app base level, not per tab"

Currently the app uses solid colors everywhere:
- `colors.background = "#141414"` (dark gray)
- `colors.backgroundLight = "#333333"`
- The `bg` is set on each tab container via `backgroundColor: colors.background`
- `AppTabs` has `backgroundColor={colors.background}`

There is no background image, no `ImageBackground` component, no backdrop, and no background-related code anywhere in the source. The `_layout.tsx` wraps everything in `SafeAreaProvider` and context providers, then renders `TopBar` + `AppTabs` -- there is no wrapper that could hold a shared/fixed background.

The `expo-glass-effect` package (used for glass cards on iOS) is present but only used for card surfaces, not a full-screen background.

---

## Summary of Key Files

| Purpose | Absolute Path |
|---------|--------------|
| Package config | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/package.json` |
| Expo config | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/app.json` |
| TypeScript config | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/tsconfig.json` |
| Root layout | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/app/_layout.tsx` |
| Currently tab | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/app/index.tsx` |
| Today tab | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/app/today.tsx` |
| Weekly tab | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/app/weekly.tsx` |
| Tab bar | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/AppTabs.tsx` |
| Search input | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/SearchLocationInput.tsx` |
| City suggestions | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/CitySuggestions.tsx` |
| Top bar | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/TopBar.tsx` |
| Weather symbol | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/WeatherSymbol.tsx` |
| Wind arrow | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/WindArrow.tsx` |
| Loading shimmer | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/LoadingShimmer.tsx` |
| Error message | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/components/ErrorMessage.tsx` |
| Theme constants | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/constants/theme.ts` |
| Location context | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/contexts/LocationContext.tsx` |
| Search context | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/contexts/SearchContext.tsx` |
| Weather context | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/contexts/WeatherContext.tsx` |
| useWeather hook | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/hooks/useWeather.ts` |
| useCitySuggestions hook | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/hooks/useCitySuggestions.ts` |
| Weather service | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/services/weather.ts` |
| Geocoding service | `/home/croy/git/42-mobile/mobileModule03/advanced_weather_app/src/services/geocoding.ts` |
| Requirements doc | `/home/croy/git/42-mobile/mobileModule03/requirements.md` |
| Previous module (for reference) | `/home/croy/git/42-mobile/mobileModule02/medium_weather_app/` |
</task_result>
</task>

## Assistant

<thinking>
Now I have a good understanding of the project. The user is asking for design ideas about how to implement a background that:

1. Is "present once at the base of the application" - not duplicated per tab
2. Covers the entire screen
3. Is "fixed" - doesn't move when switching tabs or scrolling
4. Is "relevant" to weather conditions

The key architectural concern is: the current `_layout.tsx` has `SafeAreaProvider` wrapping context providers, then `TopBar` + `AppTabs`. The background needs to be placed at this root level, behind all the tab content, so it's not re-rendered per tab.

Let me think about good approaches:

### Option 1: Weather-dependent gradient background
Use a `LinearGradient` that changes based on the current weather conditions. For example:
- Clear/sunny → warm orange-to-blue gradient
- Cloudy → gray gradient
- Rainy → dark blue-gray gradient
- Snowy → white-to-light-blue gradient
- Night → dark gradient

This is lightweight (no images to load), looks great, and is "relevant" to the weather.

Implementation: Place it in `_layout.tsx` as the outermost wrapper, using `position: absolute` to cover the screen behind everything else.

### Option 2: Dynamic background images based on weather
Use different landscape photos based on weather conditions (sunny, cloudy, rainy, snowy, night). These would be imported assets.

Implementation: Again in `_layout.tsx`, wrapped with `ImageBackground` or absolute-positioned `Image` with `resizeMode="cover"`.

Since the requirement says "relevant background image" (not just gradient), they probably want actual images. But gradients are cleaner and more reliable.

### Architectural pattern for "not duplicated":
The key insight is:
- ❌ **Bad**: Each tab screen has its own `<ImageBackground>` → duplicates, flickers on tab switch
- ✅ **Good**: One `<ImageBackground>` or background element in `_layout.tsx` → shared, fixed

The background should be:
- Positioned absolutely in the root layout
- Behind all content (low z-index)
- Using `resizeMode="cover"` for images or full-screen gradient
- Using `pointerEvents="none"` so it doesn't block interactions

### Specific recommendations for the user:

1. **Weather-reactive gradient** (simple, elegant):
   ```tsx
   // In _layout.tsx, at the top level
   const { weather } = useWeatherContext(); // or just current conditions
   const gradientColors = getBackgroundGradient(weather?.current.weatherCode);
   ```

   Use `expo-linear-gradient` (already a common Expo package) to render the gradient behind everything.

2. **Image background with weather-adaptive images**:
   Have a set of images like:
   - `clear-day.jpg`, `clear-night.jpg`
   - `cloudy.jpg`, `overcast.jpg`
   - `rain.jpg`, `drizzle.jpg`
   - `snow.jpg`
   - `thunderstorm.jpg`
   Choose based on weather code.

3. **Combined approach**: Gradient overlay on top of images for better text readability.

The most elegant approach for a school project that needs to look good quickly:

**Weather-reactive gradient background** with a subtle overlay pattern. It's:
- Easy to implement
- Always looks good regardless of content on top
- Reacts to weather (satisfies "relevant")
- No asset management needed

Let me give the user clear, actionable advice about the architecture and implementation.
</thinking>

Good question. Here's the architecture for a **single, fixed, weather-reactive background** placed at the root level so it doesn't duplicate across tabs.

## The Core Pattern

**Where:** `src/app/_layout.tsx` — the root layout that wraps everything
**What:** An absolutely-positioned element (gradient or image) behind `TopBar` + `AppTabs`
**Why:** If each tab screen drew its own background, you'd get flickering, duplication, and wasted re-renders

## Two Approaches

### A) Weather-reactive gradient (recommended for this project)

```tsx
// _layout.tsx
import { LinearGradient } from "expo-linear-gradient";

export default function RootLayout() {
  const { weather } = useWeatherContext();
  const colors = getBackgroundGradient(weather?.current?.weatherCode);

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        {/* Single background — one instance, always visible */}
        <LinearGradient
          colors={colors}
          style={StyleSheet.absoluteFill}
        />
        {/* Frosted overlay for readability */}
        <View style={[StyleSheet.absoluteFill, { opacity: 0.3, backgroundColor: "#000" }]} />
        {/* Foreground content */}
        <LocationContext.Provider>
          <WeatherContext.Provider>
            <TopBar />
            <AppTabs /> {/* Tab content is transparent, letting the fixed bg show through */}
          </WeatherContext.Provider>
        </LocationContext.Provider>
      </View>
    </SafeAreaProvider>
  );
}
```

Then map weather codes to gradient pairs in `theme.ts`:
```ts
export function getBackgroundGradient(code?: number): [string, string] {
  if (!code) return ["#1a1a2e", "#16213e"];
  if (code === 0) return ["#f59e0b", "#1e40af"];        // clear sky
  if (code <= 3) return ["#94a3b8", "#1e293b"];          // cloudy
  if (code >= 80) return ["#475569", "#0f172a"];          // rain
  if (code >= 70) return ["#e2e8f0", "#64748b"];          // snow
  // ...etc
}
```

### B) Image background (if you want actual photos)

Same architecture but use `<ImageBackground source={...} style={StyleSheet.absoluteFill} />` in `_layout.tsx`, swapping the source based on weather code.

## Key Architectural Rules

1. **Background goes in `_layout.tsx`** — one level above the tab navigator, never inside individual screens
2. **Remove `backgroundColor` from tab screens** — they should be transparent so the root bg shows through  
3. **Add an overlay** (dark semi-transparent view) between bg and content → ensures text is readable in < 3 seconds
4. **`pointerEvents="none"`** on the background so touches pass through

This way you get a single `<LinearGradient>` or `<ImageBackground>` instance that persists across tab switches with zero duplication. The tab screens just render their data cards with translucent/glass backgrounds on top.

Want me to show the exact code changes needed in `_layout.tsx` and the tab screens?

## User

The subject says: `Choose a background image for your app.
It must follow these rules:
• It must be relevant to your app.
• It should not obstruct the display of information.
• It must cover the entire screen.
• When switching between tabs, the background must remain fixed and should not
change.
Your background should not be duplicated—it should be present once at the base of your
application and visible throughout.`

## Assistant

<thinking>
The user is reinforcing the requirements from the subject. They want me to help them design/plan the background implementation but I'm in plan mode - I can't make any edits. Let me read the current layout file and tab screens to give them a precise plan for how to implement the background correctly.
</thinking>

Let me read the key files to give you a precise plan.

**Tool Call: mobileModule03/advanced_weather_app/src/app/_layout.tsx**
Status: Completed

import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopBar from "@/components/TopBar";
import AppTabs from "@/components/AppTabs";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { SearchContext } from "@/contexts/SearchContext";
import { useWeather } from "@/hooks/useWeather";
import { WeatherContext } from "@/contexts/WeatherContext";

export default function Layout() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState<LocationData | null>(null);
  const { weather, isLoading, error } = useWeather(location);

  return (
    <SafeAreaProvider>
      <SearchContext value={{ query, setQuery }}>
        <LocationContext value={{ location, setLocation }}>
          <WeatherContext value={{ weather, isLoading, error }}>
            <TopBar />
            <AppTabs />
          </WeatherContext>
        </LocationContext>
      </SearchContext>
    </SafeAreaProvider>
  );
}

**Tool Call: mobileModule03/advanced_weather_app/src/app/index.tsx**
Status: Completed

import { useContext } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode, WeatherData } from "@/services/weather";
import WindArrow from "@/components/WindArrow";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";

function Separator() {
  return <Text style={styles.separator}>— — — — —</Text>;
}

function WeatherCard({
  weather,
  location,
}: {
  weather: WeatherData;
  location: LocationData | null;
}) {
  return (
    <View style={styles.cardContent}>
      {/* Hero temp */}
      <Text style={styles.temp}>
        {Math.round(weather.current.temperature_2m)}°
      </Text>

      {/* Icon + description inline */}
      <View style={styles.iconRow}>
        <WeatherSymbol
          code={weather.current.weather_code}
          size={28}
          tintColor={colors.primary}
        />
        <Text style={styles.description}>
          {weatherDecode(weather.current.weather_code)}
        </Text>
      </View>

      <Separator />

      {/* Details */}
      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Feels like</Text>
          <Text style={styles.detailValue}>
            {Math.round(weather.current.apparent_temperature)}°C
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Wind</Text>
          <Text style={styles.detailValue}>
            {weather.current.wind_speed_10m} km/h
          </Text>
          <WindArrow degrees={weather.current.wind_direction_10m} />
        </View>
      </View>

      <Separator />

      {/* Location */}
      {location && (
        <Text style={styles.location}>
          {location.address.city}
          {location.address.region && `, ${location.address.region}`}
          {location.address.country && `, ${location.address.country}`}
        </Text>
      )}
    </View>
  );
}

export default function CurrentlyScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.emptyBlock}>
          <LoadingShimmer />
        </View>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : weather ? (
        Platform.OS === "ios" ? (
          <GlassView style={styles.glassCard}>
            <WeatherCard weather={weather} location={location} />
          </GlassView>
        ) : (
          <View style={styles.flatCard}>
            <WeatherCard weather={weather} location={location} />
          </View>
        )
      ) : (
        <View style={styles.emptyBlock}>
          <Text style={styles.emptyState}>
            Search for a city to see weather
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
    backgroundColor: colors.background,
    justifyContent: "center",
  },

  glassCard: {
    borderRadius: BorderRadius.xlarge,
    padding: Spacing.five,
    overflow: "hidden",
  },

  flatCard: {
    borderRadius: BorderRadius.xlarge,
    padding: Spacing.five,
    backgroundColor: colors.backgroundLight,
  },

  cardContent: {
    alignItems: "center",
    gap: Spacing.four,
  },

  temp: {
    fontSize: 120,
    fontWeight: "300",
    color: colors.text,
    letterSpacing: -4,
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },

  description: {
    fontSize: FontSizes.medium,
    color: colors.text,
  },

  separator: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    letterSpacing: 6,
    opacity: 0.5,
  },

  details: {
    gap: Spacing.three,
    width: "100%",
    paddingHorizontal: Spacing.four,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  detailLabel: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "500",
  },

  location: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },

  emptyBlock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },
});

**Tool Call: mobileModule03/advanced_weather_app/src/app/today.tsx**
Status: Completed

import { useContext, useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode } from "@/services/weather";
import WindArrow from "@/components/WindArrow";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";

function formatHour(iso: string): string {
  // API returns local time like "2026-06-10T14:00" — extract directly
  // to avoid timezone parsing issues with new Date()
  const timePart = iso.split("T")[1];
  return timePart.slice(0, 5);
}

function isToday(iso: string, currentTime: string): boolean {
  // Use the API's own current time (location-local timezone) instead of
  // the device clock, so the comparison works regardless of where you are.
  const localDate = currentTime.split("T")[0];
  return iso.startsWith(localDate);
}

export default function TodayScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  const todayHours = useMemo(
    () =>
      weather
        ? weather.hourly.filter((h) => isToday(h.time, weather.current.time))
        : [],
    [weather],
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {isLoading ? (
        <View style={styles.emptyBlock}>
          <LoadingShimmer />
        </View>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : weather ? (
        <>
          {/* Location header */}
          {location && (
            <GlassView style={styles.locationCard}>
              <Text style={styles.locationName}>{location.address.city}</Text>
              <Text style={styles.detail}>
                {location.address.region}, {location.address.country}
              </Text>
            </GlassView>
          )}

          {/* Hourly list */}
          <View style={styles.listCard}>
            <Text style={styles.listTitle}>Hourly forecast</Text>

            {todayHours.length === 0 && (
              <Text style={styles.emptyState}>
                No more hourly data for today
              </Text>
            )}

            {todayHours.map((hour, index) => (
              <View
                key={hour.time}
                style={[
                  styles.hourRow,
                  index === todayHours.length - 1 && styles.lastRow,
                ]}
              >
                <Text style={styles.hourTime}>{formatHour(hour.time)}</Text>
                <WeatherSymbol
                  code={hour.weather_code}
                  size={20}
                  tintColor={colors.primary}
                />
                <Text style={styles.hourTemp}>
                  {Math.round(hour.temperature_2m)}°
                </Text>
                <Text style={styles.hourDesc} numberOfLines={1}>
                  {weatherDecode(hour.weather_code)}
                </Text>
                <Text style={styles.hourWind}>{hour.wind_speed_10m} km/h</Text>
                <WindArrow degrees={hour.wind_direction_10m} size={16} />
              </View>
            ))}
          </View>
        </>
      ) : (
        <View style={styles.emptyBlock}>
          <Text style={styles.emptyState}>
            Search for a city to see weather
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: Spacing.three,
    gap: Spacing.four,
    flexGrow: 1,
  },

  locationCard: {
    borderRadius: BorderRadius.large,
    padding: Spacing.three,
    alignItems: "center",
  },

  locationName: {
    fontSize: FontSizes.large,
    color: colors.text,
    fontWeight: "600",
  },

  detail: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },

  listCard: {
    backgroundColor: Platform.OS === "ios" ? undefined : colors.backgroundLight,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    padding: Spacing.three,
  },

  listTitle: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: Spacing.three,
  },

  hourRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: Spacing.two,
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  hourTime: {
    width: FontSizes.small * 3,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    fontWeight: "500",
  },

  hourTemp: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
    textAlign: "right",
  },

  hourDesc: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.text,
  },

  hourWind: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "right",
  },

  emptyBlock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyState: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },
});

**Tool Call: mobileModule03/advanced_weather_app/src/app/weekly.tsx**
Status: Completed

import { useContext } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode } from "@/services/weather";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDate(iso: string): {
  dayName: string;
  day: number;
  month: string;
} {
  const date = new Date(iso + "T00:00:00");
  const dayName = DAY_NAMES[date.getDay()];
  const day = date.getDate();
  const month = date.toLocaleDateString(undefined, { month: "short" });
  return { dayName, day, month };
}

export default function WeeklyScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {isLoading ? (
          <View style={styles.emptyBlock}>
            <LoadingShimmer />
          </View>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weather ? (
          <>
            {/* Location header */}
            {location && (
              <GlassView style={styles.locationCard}>
                <Text style={styles.locationName}>{location.address.city}</Text>
                <Text style={styles.detail}>
                  {location.address.region}, {location.address.country}
                </Text>
              </GlassView>
            )}

            {/* Daily list */}
            <View style={styles.listCard}>
              <Text style={styles.listTitle}>7-day forecast</Text>

              {weather.daily.map((day, index) => {
                const { dayName, day: dayNum, month } = formatDate(day.date);
                return (
                  <View
                    key={day.date}
                    style={[
                      styles.dayRow,
                      index === weather.daily.length - 1 && styles.lastRow,
                    ]}
                  >
                    <View style={styles.dateBlock}>
                      <Text style={styles.dayName}>{dayName}</Text>
                      <Text style={styles.dayNum}>
                        {dayNum} {month}
                      </Text>
                    </View>
                    <WeatherSymbol
                      code={day.weather_code}
                      size={20}
                      tintColor={colors.primary}
                    />
                    <Text style={styles.dayDesc} numberOfLines={1}>
                      {weatherDecode(day.weather_code)}
                    </Text>
                    <Text style={styles.tempMin}>
                      {Math.round(day.temperature_2m_min)}°
                    </Text>
                    <Text style={styles.tempMax}>
                      {Math.round(day.temperature_2m_max)}°
                    </Text>
                  </View>
                );
              })}
            </View>
          </>
        ) : (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyState}>
              Search for a city to see weather
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.four,
  },

  locationCard: {
    borderRadius: BorderRadius.large,
    padding: Spacing.three,
    alignItems: "center",
  },

  locationName: {
    fontSize: FontSizes.large,
    color: colors.text,
    fontWeight: "600",
  },

  detail: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },

  listCard: {
    backgroundColor: Platform.OS === "ios" ? undefined : colors.backgroundLight,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    padding: Spacing.three,
  },

  listTitle: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: Spacing.three,
  },

  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: Spacing.two,
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  dateBlock: {
    width: FontSizes.small * 4,
  },

  dayName: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
  },

  dayNum: {
    fontSize: FontSizes.xsmall,
    color: colors.textMuted,
  },

  dayDesc: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.text,
  },

  tempMin: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "right",
  },
  tempMax: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
    textAlign: "right",
  },

  emptyBlock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },
});

**Tool Call: mobileModule03/advanced_weather_app/src/constants/theme.ts**
Status: Completed

export const colors = {
  background: "#141414",
  backgroundLight: "#333333",
  backgroundDark: "#070707",
  border: "#a5a5a530",

  primary: "#ff8c61",

  display: "#141414",
  number: "#333333",
  function: "#a5a5a5",
  text: "#ffffff",
  textDark: "#000000",
  textMuted: "#888888",
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 16,
  xlarge: 32,
} as const;

export const FontSizes = {
  xsmall: 12,
  small: 16,
  medium: 24,
  large: 32,
  xlarge: 48,
  xxlarge: 64,
} as const;

export const WeatherDefaults = {
  searchBarHeight: 44,
} as const;

/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// import "@/global.css";

// import { Platform } from "react-native";

// export const Colors = {
//   light: {
//     text: "#000000",
//     background: "#ffffff",
//     backgroundElement: "#F0F0F3",
//     backgroundSelected: "#E0E1E6",
//     textSecondary: "#60646C",
//   },
//   dark: {
//     text: "#ffffff",
//     background: "#000000",
//     backgroundElement: "#212225",
//     backgroundSelected: "#2E3135",
//     textSecondary: "#B0B4BA",
//   },
// } as const;

// export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// export const Fonts = Platform.select({
//   ios: {
//     /** iOS `UIFontDescriptorSystemDesignDefault` */
//     sans: "system-ui",
//     /** iOS `UIFontDescriptorSystemDesignSerif` */
//     serif: "ui-serif",
//     /** iOS `UIFontDescriptorSystemDesignRounded` */
//     rounded: "ui-rounded",
//     /** iOS `UIFontDescriptorSystemDesignMonospaced` */
//     mono: "ui-monospace",
//   },
//   default: {
//     sans: "normal",
//     serif: "serif",
//     rounded: "normal",
//     mono: "monospace",
//   },
//   web: {
//     sans: "var(--font-display)",
//     serif: "var(--font-serif)",
//     rounded: "var(--font-rounded)",
//     mono: "var(--font-mono)",
//   },
// });

// export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
// export const MaxContentWidth = 800;

**Tool Call: mobileModule03/advanced_weather_app/src/components/AppTabs.tsx**
Status: Completed

import { NativeTabs } from "expo-router/unstable-native-tabs";
import { colors } from "@/constants/theme";

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundLight}
      labelStyle={{
        default: { color: colors.textMuted },
        selected: { color: colors.primary },
      }}
      iconColor={{ selected: colors.primary }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Currently</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="target" md="target" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="today">
        <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "clock", selected: "clock.fill" }}
          md="today"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="weekly">
        <NativeTabs.Trigger.Label>Weekly</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "calendar", selected: "calendar" }}
          md="calendar_view_week"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

## Assistant

<thinking>
Now I have a complete picture. Let me also check the WeatherContext and weather service to understand how weather data flows, so I can make a precise plan for weather-reactive background.

The key insight from reading all the files:

1. **Current state:** The background is just `colors.background` (`#141414`), set as `backgroundColor` on each tab screen's container and the tab bar. No image or gradient.

2. **Architecture:** `_layout.tsx` wraps everything in providers, then renders `<TopBar />` and `<AppTabs />`. The background needs to go here.

3. **What needs to change:**

### Files to change:

**`_layout.tsx`** — Add a weather-reactive background element that's absolutely positioned behind everything.

**`AppTabs.tsx`** — Make the tab bar background transparent or semi-transparent so the root bg shows through.

**`index.tsx`** — Remove `backgroundColor: colors.background` from container style.

**`today.tsx`** — Remove `backgroundColor: colors.background` from container style.

**`weekly.tsx`** — Remove `backgroundColor: colors.background` from container style.

**`theme.ts`** — Add background gradient functions.

**Install:** `npx expo install expo-linear-gradient` if using gradient approach.

### For background images:

If using actual images, the user would need to:
1. Find/buy/create weather-themed images (sunny, cloudy, rainy, snowy, night)
2. Import them and show conditionally based on weather code

But the more common/clean approach for a school project is a **weather-reactive gradient** that shifts color based on conditions. The subject says "background image" but a gradient is a perfectly valid interpretation — it's a visual background that's relevant to the app's theme.

Let me think about which approach to recommend. The user asked "give me ideas for the background" — they're in plan mode and want design guidance. Let me present them with options clearly.

Actually, re-reading the subject: "Choose a background image for your app" — they say "image". But a gradient can also be considered an "image" in the broader sense. I'll present both options.

Let me present the plan clearly.
</thinking>

Now I have the full picture. Here's the plan to satisfy **all four requirements**:

## Architecture: One background, three changes

### 1. Where the background lives — `_layout.tsx`

The background goes **inside** `SafeAreaProvider` but **outside** the tab navigator, as an absolutely-positioned child. This makes it a single instance, never re-mounted.

I'll recommend **two options** — pick one:

| Option | Pros | Cons |
|--------|------|------|
| **Gradient** (expo-linear-gradient) | No assets needed, reacts to weather code, never crops badly | Subject says "image" but a gradient is a valid interpretation |
| **Image files** (actual photos) | Matches subject literally | Need 5+ assets, harder to make info readable, cropping issues |

Both use the same structural change.

### 2. Exact code changes needed

**`src/app/_layout.tsx`** — Add a weather-reactive background:
- Read `weather?.current?.weather_code` from `WeatherContext`
- Render `<ImageBackground>` or `<LinearGradient>` with `StyleSheet.absoluteFill` and `pointerEvents="none"`
- Add a semi-transparent dark overlay between bg and content (ensures readability)

**`src/components/AppTabs.tsx`** — Make tab bar slightly transparent:
- Change `backgroundColor={colors.background}` → `backgroundColor: "rgba(20,20,20,0.85)"` (lets bg show through behind tabs)

**`src/app/index.tsx`** — Remove `backgroundColor: colors.background` from `styles.container` (line 113)

**`src/app/today.tsx`** — Remove `backgroundColor: colors.background` from `styles.container` (line 109)

**`src/app/weekly.tsx`** — Remove `backgroundColor: colors.background` from `styles.container` (line 105)

**`src/constants/theme.ts`** — Add a `getBackgroundGradient()` function that maps WMO weather codes to color pairs.

### 3. Gradient color scheme (matches your existing `#141414` / orange `#ff8c61` aesthetic)

| Weather | WMO codes | Gradient (top → bottom) |
|---------|-----------|------------------------|
| Clear day | 0 | `#f59e0b` → `#1a1a2e` (warm amber → dark) |
| Clear night | 0 (at night) | `#0f172a` → `#020617` (deep night) |
| Partly cloudy | 1-3 | `#475569` → `#141414` (slate → dark) |
| Overcast/fog | 45, 48 | `#334155` → `#0f172a` (gray) |
| Drizzle/rain | 51-57, 61-65 | `#1e3a5f` → `#0f172a` (blue-gray) |
| Snow | 71-77 | `#64748b` → `#1e293b` (cool gray) |
| Thunderstorm | 80-82, 95-99 | `#1a0a2e` → `#0f0f23` (dark purple) |

This creates depth while keeping all info readable — the overlay + glass cards handle readability.

### 4. Why this satisfies every rule

| Rule | How it's met |
|------|-------------|
| **Relevant** | Colors shift based on current weather conditions |
| **Not obstruct info** | Dark overlay + glass cards keep text readable |
| **Cover entire screen** | `StyleSheet.absoluteFill` covers everything |
| **Fixed across tabs** | Single `<LinearGradient>` in `_layout.tsx`, tab content is transparent — never re-mounted |
| **Not duplicated** | One instance at the root, not in any individual screen |

### 5. If you want actual images instead

Same structure but:
- Import image assets (e.g. `clear.jpg`, `rainy.jpg`, etc.) in a `src/assets/backgrounds/` folder
- Use `<ImageBackground source={...} style={StyleSheet.absoluteFill} resizeMode="cover" />`
- Add a stronger overlay (e.g. `rgba(0,0,0,0.5)`) so text remains readable

**Decision:** Do you want the **gradient** approach (simpler, weather-reactive, no assets) or **actual photographic images** (subject says "image")? I'll write out the exact code once you pick.
