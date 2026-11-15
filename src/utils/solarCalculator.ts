import type { SolarInfo } from '../types/clock';

/**
 * Calculates accurate approximate Sunrise and Sunset times,
 * daylight duration, and solar progress for any latitude/longitude on a given date.
 */
export function calculateSolarTimes(
  lat: number,
  lng: number,
  date: Date = new Date(),
  timezone: string = 'UTC'
): SolarInfo {
  // Day of the year
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  // Solar declination approximation (in radians)
  const declination = 23.45 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81)) * (Math.PI / 180);
  const latRad = lat * (Math.PI / 180);

  // Hour angle calculation: cos(omega) = -tan(lat) * tan(declination)
  let cosOmega = -Math.tan(latRad) * Math.tan(declination);

  // Polar day/night clamping
  if (cosOmega > 1) cosOmega = 1; // Polar night
  if (cosOmega < -1) cosOmega = -1; // Midnight sun

  const omega = Math.acos(cosOmega); // Half-day in radians
  const halfDayHours = (omega * (180 / Math.PI)) / 15; // in hours

  // Solar noon estimation in UTC: 12 - (lng / 15)
  const solarNoonUtc = 12 - lng / 15;
  const sunriseUtcHours = solarNoonUtc - halfDayHours;
  const sunsetUtcHours = solarNoonUtc + halfDayHours;

  // Convert UTC hours to local date objects using Intl.DateTimeFormat
  const formatTimeInTimezone = (utcHoursDecimal: number): string => {
    const totalMinutes = Math.round(utcHoursDecimal * 60);
    const normalizedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
    const hours = Math.floor(normalizedMinutes / 60);
    const mins = normalizedMinutes % 60;

    // Create a temporary UTC date
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), hours, mins, 0));

    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(d);
      return parts;
    } catch {
      return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    }
  };

  const sunriseStr = formatTimeInTimezone(sunriseUtcHours);
  const sunsetStr = formatTimeInTimezone(sunsetUtcHours);

  // Total daylight calculation
  const totalDaylightMinutes = Math.round(halfDayHours * 2 * 60);
  const dlHours = Math.floor(totalDaylightMinutes / 60);
  const dlMins = totalDaylightMinutes % 60;
  const daylightDurationStr = `${String(dlHours).padStart(2, '0')}h ${String(dlMins).padStart(2, '0')}m`;

  // Parse sunrise/sunset into minutes from midnight for current city local time
  const [srH, srM] = sunriseStr.split(':').map(Number);
  const [ssH, ssM] = sunsetStr.split(':').map(Number);
  const sunriseMins = srH * 60 + srM;
  const sunsetMins = ssH * 60 + ssM;

  // Get current local minutes in timezone
  let currentLocalMins = 12 * 60;
  try {
    const nowFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const [cH, cM] = nowFormatter.format(date).split(':').map(Number);
    currentLocalMins = cH * 60 + cM;
  } catch {
    currentLocalMins = date.getHours() * 60 + date.getMinutes();
  }

  const isDaytime = currentLocalMins >= sunriseMins && currentLocalMins <= sunsetMins;

  let sunProgress = 0;
  if (currentLocalMins <= sunriseMins) {
    sunProgress = 0;
  } else if (currentLocalMins >= sunsetMins) {
    sunProgress = 100;
  } else {
    sunProgress = Math.round(((currentLocalMins - sunriseMins) / (sunsetMins - sunriseMins)) * 100);
  }

  return {
    sunrise: sunriseStr,
    sunset: sunsetStr,
    daylightDuration: daylightDurationStr,
    daylightMinutes: totalDaylightMinutes,
    isDaytime,
    sunProgressPercent: Math.max(0, Math.min(100, sunProgress)),
  };
}
