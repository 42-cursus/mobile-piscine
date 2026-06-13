export function getIsNight(
  timeIso: string,
  sunriseHour = 6,
  sunsetHour = 18,
): boolean {
  const hour = parseInt(timeIso.split("T")[1].split(":")[0], 10);
  return hour < sunriseHour || hour >= sunsetHour;
}
