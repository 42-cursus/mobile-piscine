// https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json

export interface GeocodingSuggestion {
  id: number;
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  region: string | null; // region/state
  country_code: string;
}

export async function fetchSuggestions(
  query: string,
): Promise<GeocodingSuggestion[]> {
  // 1. Guard: minimum 2 characters
  if (query.trim().length < 2) {
    return [];
  }

  // 2. Build URL with query, count=5, language=en
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query,
  )}&count=5&language=en&format=json`;

  // 3. fetch() it
  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error(
        "Error fetching geocoding suggestions:",
        response.status,
        response.statusText,
      );
      return [];
    }

    // 4. Parse JSON, extract results
    const data = await response.json();
    if (!data.results || !Array.isArray(data.results)) {
      // console.error("Unexpected geocoding API response format:", data);
      console.warn("No results found for geocoding query:", query);
      return [];
    }

    // 5. Map to our type, or return empty array
    return data.results.map(
      (item: any): GeocodingSuggestion => ({
        id: item.id,
        latitude: item.latitude,
        longitude: item.longitude,
        city: item.name,
        region: item.admin1 || null, // region/state might be in admin1
        country: item.country,
        country_code: item.country_code,
      }),
    );
  } catch (error) {
    console.error("Network error while fetching geocoding suggestions:", error);
    return [];
  }
}
