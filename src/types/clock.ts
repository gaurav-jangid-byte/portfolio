export type ClockTheme = 'white' | 'grey' | 'black';

export type TimeFormat = '12h' | '24h';

export type ActiveDockTab = 'search' | 'clock' | 'world' | 'timer';

export interface CityInfo {
  id: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
  displayLines: string[]; // e.g. ["Los", "Angeles,", "California,", "USA"]
  lat: number;
  lng: number;
  weatherTemp: number; // in Celsius
  weatherCondition: string;
  flag: string;
}

export interface SolarInfo {
  sunrise: string; // e.g. "07:12"
  sunset: string;  // e.g. "17:17"
  daylightDuration: string; // e.g. "10h 06m"
  daylightMinutes: number;
  isDaytime: boolean;
  sunProgressPercent: number; // 0 to 100
}
