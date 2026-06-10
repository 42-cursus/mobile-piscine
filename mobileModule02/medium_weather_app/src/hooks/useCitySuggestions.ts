// useCitySuggestions.ts
import { useState, useEffect } from "react";
import { fetchSuggestions, GeocodingSuggestion } from "@/services/geocoding";

export function useCitySuggestions(query: string) {
  const [suggestions, setSuggestions] = useState<GeocodingSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // useEffect + setTimeout debounce here
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const result = await fetchSuggestions(query);
        setSuggestions(result);
      } catch (error) {
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return { suggestions, isLoading };
}
