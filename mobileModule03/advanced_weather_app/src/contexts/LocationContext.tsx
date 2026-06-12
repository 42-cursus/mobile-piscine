import { createContext } from "react";

export interface LocationData {
  coords: { latitude: number; longitude: number };
  address: {
    streetNumber: string | null;
    street: string | null;
    district: string | null;
    city: string | null;
    region: string | null;
    country: string | null;
  };
  timestamp: number; // when the location was obtained
  label: string; // the "Paris, France" display string
}

export const LocationContext = createContext<{
  location: LocationData | null;
  setLocation: (location: LocationData | null) => void;
}>({
  location: null,
  setLocation: () => {},
});
