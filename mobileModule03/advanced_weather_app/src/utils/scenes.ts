export type SceneKey =
  | "clear"
  | "cloudy"
  | "rain"
  | "storm"
  | "snow"
  | "fog"
  | "wind"
  | "nightClear"
  | "nightCloudy"
  | "nightRain"
  | "nightStorm"
  | "nightSnow"
  | "nightFog";

export type SceneConfig = {
  gradient: [string, string, ...string[]];
  sun?: boolean;
  moon?: boolean;
  clouds?: number;
  rain?: number;
  snow?: number;
  stars?: boolean;
  wind?: boolean;
};

export const SCENES: Record<SceneKey, SceneConfig> = {
  clear: {
    gradient: ["#5EC8FF", "#B8F3FF", "#FFF2B8"],
    sun: true,
    clouds: 1,
    stars: false,
  },
  cloudy: {
    gradient: ["#8EB4CC", "#D7E4EC", "#EEF3F6"],
    clouds: 8,
  },
  rain: {
    gradient: ["#4D88C7", "#7DA8D6", "#C5D7EA"],
    clouds: 3,
    rain: 40,
  },
  storm: {
    gradient: ["#27374A", "#42576E", "#6C7E92"],
    clouds: 4,
    rain: 55,
  },
  snow: {
    gradient: ["#86BEE8", "#CFEFFF", "#F8FDFF"],
    clouds: 2,
    snow: 36,
  },
  fog: {
    gradient: ["#97A8B2", "#C7D2D8", "#E6ECEF"],
    clouds: 1,
  },
  wind: {
    gradient: ["#75B7D8", "#BFE9F6", "#EAFBFF"],
    clouds: 2,
    wind: true,
  },
  nightClear: {
    gradient: ["#0E1A3A", "#1B2D5A", "#314C8A"],
    moon: true,
    stars: true,
  },
  nightCloudy: {
    gradient: ["#16233F", "#2A3A5F", "#4D5E86"],
    moon: true,
    clouds: 2,
  },
  nightRain: {
    gradient: ["#0F1B33", "#1D2E4F", "#31476B"],
    moon: true,
    clouds: 3,
    rain: 40,
  },
  nightStorm: {
    gradient: ["#0B1222", "#1A2438", "#2A3550"],
    clouds: 4,
    rain: 55,
  },
  nightSnow: {
    gradient: ["#13233D", "#2A4468", "#4F6D96"],
    moon: true,
    clouds: 2,
    snow: 36,
  },
  nightFog: {
    gradient: ["#1A2433", "#2F3B4A", "#4A5865"],
    clouds: 1,
    moon: true,
  },
};

/**
 * Maps WMO weather codes to a normalized scene.
 * Thunderstorm → storm, Snow → snow, Rain → rain, etc.
 */
export function mapCodeToScene(code: number, isNight: boolean): SceneKey {
  if (code >= 95 && code <= 99) {
    return isNight ? "nightStorm" : "storm";
  }

  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return isNight ? "nightSnow" : "snow";
  }

  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return isNight ? "nightRain" : "rain";
  }

  if (code === 45 || code === 48) {
    return isNight ? "nightFog" : "fog";
  }

  if (code === 2 || code === 3) {
    return isNight ? "nightCloudy" : "cloudy";
  }

  if (code === 1) {
    return isNight ? "nightCloudy" : "clear";
  }

  if (code === 0) {
    return isNight ? "nightClear" : "clear";
  }

  return isNight ? "nightCloudy" : "clear";
}
