import { useState, useCallback } from "react";
import { 
    Box, 
    ScrollView, 
    VStack, 
    HStack, 
    Heading, 
    Text, 
    Pressable,
    Center,
    Button,
    ButtonText,
} from "@gluestack-ui/themed";
import { Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Header } from "../../components";
import { useAuth } from "../../context/AuthContext";

const BOOKMARKS_KEY = '@berita_bookmarks';
const READING_HISTORY_KEY = '@berita_reading_history';

const Profile = () => {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [stats, setStats] = useState({
        bookmarks: 0,
        readingHistory: 0,
    });

    const loadStats = async () => {
        try {
            const bookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);
            const history = await AsyncStorage.getItem(READING_HISTORY_KEY);
            setStats({
                bookmarks: bookmarks ? JSON.parse(bookmarks).length : 0,
                readingHistory: history ? JSON.parse(history).length : 0,
            });
        } catch (error) {
            console.error('Error loading stats:', error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadStats();
        }, [])
    );

    const handleClearHistory = () => {
        Alert.alert(
            "Hapus Riwayat Baca",
            "Apakah Anda yakin ingin menghapus semua riwayat baca?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await AsyncStorage.removeItem(READING_HISTORY_KEY);
                            loadStats();
                            Alert.alert("Sukses", "Riwayat baca berhasil dihapus");
                        } catch (error) {
                            console.error('Error clearing history:', error);
                        }
                    },
                },
            ]
        );
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Apakah Anda yakin ingin keluar?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        const result = await logout();
                        if (result.success) {
                            router.replace("/login");
                        }
                    },
                },
            ]
        );
    };

    const MenuItem = ({ icon, title, subtitle, onPress, color = "$gray700" }) => (
        <Pressable onPress={onPress}>
            <HStack 
                p="$4" 
                alignItems="center" 
                gap="$3"
                bg="$white"
                borderRadius="$lg"
                mb="$2"
            >
                <Box
                    bg="$gray100"
                    w={48}
                    h={48}
                    borderRadius="$full"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Ionicons name={icon} size={24} color={color} />
                </Box>
                <VStack flex={1}>
                    <Heading size="sm">{title}</Heading>
                    {subtitle && (
                        <Text fontSize="$xs" color="$gray600">
                            {subtitle}
                        </Text>
                    )}
                </VStack>
                <Ionicons name="chevron-forward-outline" size={20} color="#999" />
            </HStack>
        </Pressable>
    );

    return (
        <Box flex={1} bg="$gray50">
            <Header title="Profil" />
            
            <ScrollView>
                <VStack p="$4" gap="$4">
                    {/* Profile Card */}
                    <Box
                        bg="$blue600"
                        p="$6"
                        borderRadius="$xl"
                        shadowColor="$black"
                        shadowOffset={{ width: 0, height: 2 }}
                        shadowOpacity={0.1}
                        shadowRadius={8}
                    >
                        <Center>
                            <Box
                                bg="$white"
                                w={80}
                                h={80}
                                borderRadius="$full"
                                alignItems="center"
                                justifyContent="center"
                                mb="$3"
                            >
                                <Ionicons name="person" size={40} color="#2563eb" />
                            </Box>
                            <Heading size="lg" color="$white" mb="$1">
                                {user?.displayName || user?.name || "Pengguna"}
                            </Heading>
                            <Text fontSize="$sm" color="$white" opacity={0.9}>
                                {user?.email || "user@example.com"}
                            </Text>
                        </Center>
                    </Box>

                    {/* Stats */}
                    <HStack gap="$2">
                        <Box
                            flex={1}
                            bg="$white"
                            p="$4"
                            borderRadius="$lg"
                            alignItems="center"
                        >
                            <Ionicons name="bookmark" size={28} color="#2563eb" />
                            <Heading size="xl" mt="$2">
                                {stats.bookmarks}
                            </Heading>
                            <Text fontSize="$xs" color="$gray600">
                                Tersimpan
                            </Text>
                        </Box>
                        <Box
                            flex={1}
                            bg="$white"
                            p="$4"
                            borderRadius="$lg"
                            alignItems="center"
                        >
                            <Ionicons name="eye" size={28} color="#10b981" />
                            <Heading size="xl" mt="$2">
                                {stats.readingHistory}
                            </Heading>
                            <Text fontSize="$xs" color="$gray600">
                                Dibaca
                            </Text>
                        </Box>
                    </HStack>

                    {/* Menu Items */}
                    <VStack mt="$2">
                        <MenuItem
                            icon="notifications-outline"
                            title="Notifikasi"
                            subtitle="Atur preferensi notifikasi"
                            onPress={() => Alert.alert("Info", "Fitur notifikasi akan segera hadir")}
                        />
                        
                        <MenuItem
                            icon="time-outline"
                            title="Riwayat Baca"
                            subtitle={`${stats.readingHistory} artikel dibaca`}
                            onPress={handleClearHistory}
                        />
                        
                        <MenuItem
                            icon="settings-outline"
                            title="Pengaturan"
                            subtitle="Preferensi aplikasi"
                            onPress={() => Alert.alert("Info", "Fitur pengaturan akan segera hadir")}
                        />
                        
                        <MenuItem
                            icon="help-circle-outline"
                            title="Bantuan"
                            subtitle="FAQ dan dukungan"
                            onPress={() => Alert.alert("Info", "Fitur bantuan akan segera hadir")}
                        />
                        
                        <MenuItem
                            icon="information-circle-outline"
                            title="Tentang Aplikasi"
                            subtitle="Versi 1.0.0"
                            onPress={() => Alert.alert(
                                "Tentang Aplikasi",
                                "Berita Indonesia App v1.0.0\n\nAplikasi berita terpercaya dari berbagai sumber media Indonesia.\n\n© 2025 Berita Indonesia"
                            )}
                        />
                    </VStack>

                    {/* Logout Button */}
                    {user && (
                        <Button
                            size="lg"
                            bg="$red600"
                            mt="$4"
                            onPress={handleLogout}
                        >
                            <HStack gap="$2" alignItems="center">
                                <Ionicons name="log-out-outline" size={20} color="white" />
                                <ButtonText>Logout</ButtonText>
                            </HStack>
                        </Button>
                    )}
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default Profile;