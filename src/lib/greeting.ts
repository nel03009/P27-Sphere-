export function getHourInTimezone(
  timezone: string = Intl.DateTimeFormat().resolvedOptions().timeZone,
  date: Date = new Date(),
): number {
  const hour = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: false,
    timeZone: timezone,
  }).format(date);

  return Number.parseInt(hour, 10);
}

export function getTimezoneGreeting(
  timezone: string = Intl.DateTimeFormat().resolvedOptions().timeZone,
  date: Date = new Date(),
): string {
  const hour = getHourInTimezone(timezone, date);

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 17) {
    return "Good afternoon";
  }

  return "Good evening";
}
