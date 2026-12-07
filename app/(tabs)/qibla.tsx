
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

function calculateQibla(lat: number, lng: number) {
    const toRad = (degree: number) => degree * Math.PI / 180;
    const toDeg = (radian: number) => radian * 180 / Math.PI;

    const lat1 = toRad(lat);
    const lat2 = toRad(KAABA_LAT);
    const lngDiff = toRad(KAABA_LNG - lng);

    const y = Math.sin(lngDiff);
    const x =
        Math.cos(lat1) * Math.tan(lat2) -
        Math.sin(lat1) * Math.cos(lngDiff);

    return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export default function qibla() {
    const [qiblaBearing, setQiblaBearing] = useState<number | null>(null);
    const [heading, setHeading] = useState<number | null>(null);
    const [accuracy, setAccuracy] = useState<number>(0);
    const [error, setError] = useState("");

    useEffect(() => {
        let subscription: Location.LocationSubscription | null = null;
        let isMounted = true;

        async function startCompass() {
            try {
                const { status } =
                    await Location.requestForegroundPermissionsAsync();

                if (status !== "granted") {
                    if (isMounted) {
                        setError("Location permission is required.");
                    }
                    return;
                }

                const position = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High,
                });

                if (!isMounted) return;

                const bearing = calculateQibla(
                    position.coords.latitude,
                    position.coords.longitude
                );

                setQiblaBearing(bearing);

                subscription = await Location.watchHeadingAsync(
                    (result) => {
                        if (!isMounted) return;

                        // Prefer true north when available.
                        const currentHeading =
                            result.trueHeading >= 0
                                ? result.trueHeading
                                : result.magHeading;

                        setHeading(currentHeading);
                        setAccuracy(result.accuracy);
                    },
                    (reason) => {
                        if (isMounted) setError(reason);
                    }
                );
            } catch (err) {
                if (isMounted) {
                    setError("Unable to start the compass.");
                }
            }
        }

        startCompass();

        return () => {
            isMounted = false;
            subscription?.remove();
        };
    }, []);

    const arrowRotation =
        qiblaBearing !== null && heading !== null
            ? (qiblaBearing - heading + 360) % 360
            : 0;

    const accuracyText = [
        "Uncalibrated",
        "Low accuracy",
        "Medium accuracy",
        "High accuracy",
    ][accuracy] ?? "Unknown accuracy";

    return (
        <SafeAreaView style={styles.container}>
            <Text variant="headlineMedium" style={styles.title}>
                Qibla Compass
            </Text>

            <Text style={styles.subtitle}>
                Find the direction of the Kaaba
            </Text>

            {error ? (
                <Text style={styles.error}>{error}</Text>
            ) : qiblaBearing === null || heading === null ? (
                <Text style={styles.loading}>
                    Finding your direction...
                </Text>
            ) : (
                <>
                    <View style={styles.compass}>
    <View
        style={{
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ rotate: `${-heading}deg` }],
        }}
    >
        <Text style={[styles.direction, styles.north]}>N</Text>
        <Text style={[styles.direction, styles.south]}>S</Text>
        <Text style={[styles.direction, styles.east]}>E</Text>
        <Text style={[styles.direction, styles.west]}>W</Text>

        {/* Qibla direction relative to north */}
        <MaterialDesignIcons
            name="navigation"
            size={85}
            color="#1B5E45"
            style={{
                position: 'absolute',
                transform: [{ rotate: `${qiblaBearing}deg` }],
            }}
        />
    </View>

    <View style={styles.centerDot} />
</View>

                    <Text style={styles.bearing}>
                        {Math.round(qiblaBearing)}°
                    </Text>

                    <Text style={styles.description}>
                        Qibla direction from true north
                    </Text>

                    <View style={styles.info}>
                        <Text style={styles.infoTitle}>
                            Compass accuracy
                        </Text>
                        <Text style={styles.infoValue}>
                            {accuracyText}
                        </Text>
                    </View>

                    <Text style={styles.instruction}>
                        Rotate your phone until the arrow points toward
                        the Qibla.
                    </Text>
                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontWeight: "bold",
        color: "#1B5E45",
        marginTop: 20,
    },
    subtitle: {
        color: "#777777",
        marginTop: 8,
        marginBottom: 40,
    },
    compass: {
        width: 280,
        height: 280,
        borderRadius: 140,
        borderWidth: 3,
        borderColor: "#1B5E45",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    direction: {
        position: "absolute",
        fontSize: 16,
        fontWeight: "bold",
        color: "#777777",
    },
    north: {
        top: 12,
    },
    south: {
        bottom: 12,
    },
    east: {
        right: 14,
    },
    west: {
        left: 14,
    },
    arrowContainer: {
        alignItems: "center",
        justifyContent: "center",
    },
    centerDot: {
        position: "absolute",
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#1B5E45",
    },
    bearing: {
        fontSize: 42,
        fontWeight: "bold",
        color: "#1B5E45",
        marginTop: 25,
    },
    description: {
        color: "#777777",
        marginTop: 4,
    },
    info: {
        alignItems: "center",
        marginTop: 30,
    },
    infoTitle: {
        fontSize: 14,
        color: "#777777",
    },
    infoValue: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1B5E45",
        marginTop: 5,
    },
    instruction: {
        textAlign: "center",
        color: "#777777",
        marginTop: 25,
        paddingHorizontal: 20,
    },
    loading: {
        marginTop: 80,
        color: "#777777",
    },
    error: {
        marginTop: 80,
        color: "red",
        textAlign: "center",
    },
});
