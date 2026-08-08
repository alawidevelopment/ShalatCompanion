import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from 'expo-location'
import { calculatePrayerTimes, formatPrayerTime } from "../../servces/prayer";

export default function Index()
{
    const [methodChoosed, setChoosedMethod] = useState('kemenag');
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errMsg, setErrMsg] = useState('');
    const [prayTimes, setPrayTimes] = useState<any>();

    useEffect(()=>{
        async function getCurrentLocation() {
            let {status} = await Location.requestForegroundPermissionsAsync();
            if(status !== 'granted'){
                setErrMsg('Permission to access location was denied !');
                return;
            }
            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
            let praytimes = calculatePrayerTimes(location.coords.latitude , location.coords.longitude);
            setPrayTimes(praytimes);
        }
        getCurrentLocation();
    }, []);

    return(
        <SafeAreaView>
            <View>
                <Text>Fajr {formatPrayerTime(prayTimes.fajr)}</Text>
            </View>
            <View>
                <Text>Dhuhr {formatPrayerTime(prayTimes.dhuhr)}</Text>
            </View>
            <View>
                <Text>Asr {formatPrayerTime(prayTimes.asr)}</Text>
            </View>
            <View>
                <Text>Maghrib {formatPrayerTime(prayTimes.maghrib)}</Text>
            </View>
            <View>
                <Text>Isya {formatPrayerTime(prayTimes.isha)}</Text>
            </View>
        </SafeAreaView>
    )
}