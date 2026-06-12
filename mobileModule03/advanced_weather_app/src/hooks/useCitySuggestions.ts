import { useState, useEffect, useRef } from "react";
import { fetchSuggestions, GeocodingSuggestion } from "@/services/geocoding";

export function useCitySuggestions(query: string) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<GeocodingSuggestion[]>([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    if (query.trim().length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const result = await fetchSuggestions(query);
        if (mountedRef.current) {
          setSuggestions(result);
        }
      } catch {
        if (mountedRef.current) {
          setSuggestions([]);
        }
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      mountedRef.current = false;
    };
  }, [query]);

  return { suggestions, isLoading };
}
