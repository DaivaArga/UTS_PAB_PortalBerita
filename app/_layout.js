import { Stack } from "expo-router";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { AuthProvider } from "../context/AuthContext";

const noHead = { headerShown: false };

const StackLayout = () => {
    return (
        <GluestackUIProvider config={config}>
            <AuthProvider>
                <Stack>
                    <Stack.Screen name="index" options={noHead} />
                    <Stack.Screen name="login" options={noHead} />
                    <Stack.Screen name="register" options={noHead} />
                    <Stack.Screen name="(tabs)" options={noHead} />
                    <Stack.Screen name="article-detail" options={noHead} />
                    <Stack.Screen name="category-news" options={noHead} />
                    <Stack.Screen name="source-news" options={noHead} />
                    <Stack.Screen name="search" options={noHead} />
                </Stack>
            </AuthProvider>
        </GluestackUIProvider>
    );
};

export default StackLayout;