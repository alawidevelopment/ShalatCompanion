import { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { List, Text } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from 'expo-location'
import { calculatePrayerTimes, formatPrayerTime } from "../../servces/prayer";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

export default function Index()
{
    const [methodChoosed, setChoosedMethod] = useState('kemenag');
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errMsg, setErrMsg] = useState('');
    const [prayTimes, setPrayTimes] = useState<any>();
    const [now, setNow] = useState(new Date());
    const [nextPrayer, setNextPrayer] = useState<any>();

    useEffect(() => {
    const timer = setInterval(() => {
        setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
    }, []);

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
            let arrPray = [
                { name: 'Fajr', time: praytimes.fajr, icon: 'weather-sunset-up' },
                { name: 'Dhuhr', time: praytimes.dhuhr, icon: 'weather-sunny' },
                { name: 'Asr', time: praytimes.asr, icon: 'weather-sunny' },
                { name: 'Maghrib', time: praytimes.maghrib, icon: 'weather-sunset-down' },
                { name: 'Isha', time: praytimes.isha, icon: 'weather-night' },
            ];
            const next = arrPray.find(
                (prayer) => prayer.time > now
            );
            console.log(next);
            setNextPrayer(next);
            setPrayTimes(arrPray);
        }
        getCurrentLocation();
    }, []);

    return(
        <SafeAreaView style={{flex:1, padding:10}}>
            {
                now && (
                    <View>
                        <Text>
                            {now.toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                                hour12: false,
                            })}
                        </Text>
                    </View>
                )
            }
            {
                !prayTimes && (<Text>loading</Text>)
            }
            {
                nextPrayer && (
                <View>
                    <Text>Next Prayer</Text>
                    <Text>{nextPrayer.name}</Text>
                    <Text>{formatPrayerTime(nextPrayer.time)}</Text>
                </View>
            )}
                        {
                prayTimes && !nextPrayer && (
                <View>
                    <Text>Next Prayer</Text>
                    <Text>Tommorow Fajr</Text>
                </View>
            )}
            {
                prayTimes && (
                    <List.Section>
                    {prayTimes.map((prayer:any) => (
                        <TouchableOpacity key={prayer.name}>
                    <List.Item
                        key={prayer.name}
                        title={prayer.name}
                        left={() => (
                        <List.Icon
                            icon={() => (
                            <MaterialDesignIcons
                                name={prayer.icon}
                                size={28}
                            />
                            )}
                        />
                        )}
                        right={() => (
                        <List.Subheader>
                            <Text variant="headlineSmall">{formatPrayerTime(prayer.time)}</Text>
                        </List.Subheader>
                        )}
                    />
                    </TouchableOpacity>
                    ))}
                    </List.Section>
            )}

        </SafeAreaView>
    )
}