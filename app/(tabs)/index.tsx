import { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { List, Text } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from 'expo-location'
import { calculatePrayerTimes, formatPrayerTime, formatRemaining } from "../../servces/prayer";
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
            {/* tampilan jam  */}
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
            {/* tampilan next prayer */}
            {
                !prayTimes && (<Text>loading</Text>)
            }
            {
                nextPrayer && (
                <View
                    style={{
                        backgroundColor: '#1B5E45',
                        padding: 24,
                        borderRadius: 16,
                        alignItems: 'center',
                        marginVertical: 15,
                    }}
                >
                    <Text style={{ color: '#FFFFFF', fontSize: 16 }}>
                        Next Prayer
                    </Text>

                    <Text
                        style={{
                            color: '#FFFFFF',
                            fontSize: 24,
                            fontWeight: '600',
                            marginTop: 8,
                        }}
                    >
                        {nextPrayer ? nextPrayer.name : 'Tomorrow Fajr'}
                    </Text>

                    <Text
                        style={{
                            color: '#FFFFFF',
                            fontSize: 48,
                            fontWeight: 'bold',
                            marginVertical: 4,
                        }}
                    >
                        {nextPrayer ? formatPrayerTime(nextPrayer.time) : '--:--'}
                    </Text>

                    <Text style={{ color: '#D1E8DC', fontSize: 14 }}>
                        {nextPrayer
                            ? `in ${formatRemaining(nextPrayer.time, now)}`
                            : 'Coming up tomorrow'}
                    </Text>
                </View>
            )}
                        {
                prayTimes && !nextPrayer && (
                <View>
                    <Text>Next Prayer</Text>
                    <Text>Tommorow Fajr</Text>
                </View>
            )}
            {/* praying list */}
            {
            <View>
                { prayTimes && prayTimes.map((prayer: any) => {
    const isNextPrayer = nextPrayer?.name === prayer.name;

    return (
        <TouchableOpacity key={prayer.name}>
            <List.Item
                title={prayer.name}
                style={{
                    backgroundColor: isNextPrayer ? '#1B5E45' : '#FFFFFF',
                    borderRadius: 12,
                    marginVertical: 4,
                    marginHorizontal: 8,
                    paddingLeft: 12,
                }}
                titleStyle={{
                    color: isNextPrayer ? '#FFFFFF' : '#222222',
                    fontWeight: isNextPrayer ? 'bold' : 'normal',
                }}
                left={() => (
                    <List.Icon
                        color={isNextPrayer ? '#FFFFFF' : '#222222'}
                        icon={() => (
                            <MaterialDesignIcons
                                name={prayer.icon}
                                size={28}
                                color={isNextPrayer ? '#FFFFFF' : '#222222'}
                            />
                        )}
                    />
                )}
                right={() => (
                    <List.Subheader
                        style={{
                            color: isNextPrayer ? '#FFFFFF' : '#222222',
                        }}
                    >
                        <Text
                            variant="headlineSmall"
                            style={{
                                color: isNextPrayer ? '#FFFFFF' : '#222222',
                                fontWeight: isNextPrayer ? 'bold' : 'normal',
                            }}
                        >
                            {formatPrayerTime(prayer.time)}
                        </Text>
                    </List.Subheader>
                )}
            />
        </TouchableOpacity>
    );
})}
            </View>
            
            }

        </SafeAreaView>
    )
}