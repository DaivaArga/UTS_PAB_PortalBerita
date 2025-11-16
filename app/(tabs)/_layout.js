import { Tabs } from "expo-router/tabs";
import { Text } from "@gluestack-ui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";

const noHead = { headerShown: false };

const TabsLayout = () => {
    return (
        <Tabs
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color }) => {
                    let iconName;
                    switch (route.name) {
                        case "home":
                            iconName = "home-outline";
                            break;
                        case "categories":
                            iconName = "grid-outline";
                            break;
                        case "sources":
                            iconName = "newspaper-outline";
                            break;
                        case "bookmarks":
                            iconName = "bookmark-outline";
                            break;
                        case "profile":
                            iconName = "person-outline";
                            break;
                    }
                    return (
                        <Ionicons
                            name={iconName}
                            size={26}
                            color={focused ? "#2563eb" : color}
                        />
                    );
                },
                tabBarIconStyle: { marginTop: 5 },
                tabBarStyle: {
                    height: 70,
                },
                tabBarLabel: ({ children, color, focused }) => {
                    return (
                        <Text 
                            mb="$2" 
                            color={focused ? "$blue600" : color} 
                            fontSize="$xs"
                        >
                            {children}
                        </Text>
                    );
                },
            })}
        >
            <Tabs.Screen name="home" options={{ title: "Beranda", ...noHead }} />
            <Tabs.Screen name="categories" options={{ title: "Kategori", ...noHead }} />
            <Tabs.Screen name="sources" options={{ title: "Sumber", ...noHead }} />
            <Tabs.Screen name="bookmarks" options={{ title: "Tersimpan", ...noHead }} />
            <Tabs.Screen name="profile" options={{ title: "Profil", ...noHead }} />
        </Tabs>
    );
};

export default TabsLayout;