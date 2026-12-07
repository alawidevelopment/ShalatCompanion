import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
} from "adhan";

export function calculatePrayerTimes(
  latitude: number,
  longitude: number,
//   settings : {calculationMethod : String, madhab : String} | null
) {
  const coordinates = new Coordinates(latitude, longitude);

  const params = CalculationMethod.Other();

  params.fajrAngle = 20;
  params.ishaAngle = 18;
  params.madhab = Madhab.Shafi;

  const prayerTimes = new PrayerTimes(
    coordinates,
    new Date(),
    params
  );

  return prayerTimes;
}

export const formatPrayerTime = (date: Date) => {
    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
};

export function formatRemaining(target: Date, now: Date) {
    const diff = Math.max(0, target.getTime() - now.getTime());

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (hours > 0) {
        return `${hours}h ${minutes}m ${seconds}s`;
    }

    if (minutes > 0) {
        return `${minutes}m ${seconds}s`;
    }

    return `${seconds}s`;
}