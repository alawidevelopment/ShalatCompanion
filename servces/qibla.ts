const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

export function calculateQibla(lat: number, lng: number) {
    const toRad = (degree: number) => degree * Math.PI / 180;
    const toDeg = (radian: number) => radian * 180 / Math.PI;

    const lat1 = toRad(lat);
    const lat2 = toRad(KAABA_LAT);
    const lngDiff = toRad(KAABA_LNG - lng);

    const y = Math.sin(lngDiff);
    const x =
        Math.cos(lat1) * Math.tan(lat2) -
        Math.sin(lat1) * Math.cos(lngDiff);

    const bearing = toDeg(Math.atan2(y, x));

    return (bearing + 360) % 360;
}