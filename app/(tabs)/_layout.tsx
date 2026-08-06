import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import { Tabs } from "expo-router";

export default function TabLayout(){
    return(
        <Tabs 
            screenOptions={{
                headerShown: false,
                tabBarActiveBackgroundColor: "#81C784",
                tabBarActiveTintColor: "#1B5E20",
                tabBarInactiveTintColor: "#2E7D32",
                tabBarStyle: {
                    backgroundColor: "#FFFFFF",
                }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    headerShown : false,
                    title : 'Pray Time',
                    tabBarIcon : ({ color, size }) => <MaterialDesignIcons name="clock-outline" size={28} color={color}/>
                }}
            />
            <Tabs.Screen
                name="qibla"
                options={{
                    headerShown : false,
                    title : 'Qibla',
                    tabBarIcon : ({ color, size }) => <MaterialDesignIcons name="compass-outline" size={28} color={color}/>
                }}
            />
            <Tabs.Screen
                name="dzikr"
                options={{
                    headerShown : false,
                    title : 'Dzikr',
                    tabBarIcon : ({ color, size }) => <MaterialDesignIcons name="counter" size={28} color={color}/>
                }}
            />
            <Tabs.Screen
                name="mosque"
                options={{
                    headerShown : false,
                    title : 'Mosque',
                    tabBarIcon : ({ color, size }) => <MaterialDesignIcons name="mosque" size={28} color={color}/>
                }}
            />
        </Tabs>
    )
}