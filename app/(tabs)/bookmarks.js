import { useState, useEffect, useCallback } from "react";
import { Box, ScrollView, VStack, Heading, Pressable, Text, HStack } from "@gluestack-ui/themed";
import { RefreshControl, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Header, NewsCard, EmptyState } from "../../components";

const BOOKMARKS_KEY = '@berita_bookmarks';

const Bookmarks = () => {
    const [bookmarks, setBookmarks] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadBookmarks = async () => {
        try {
            const savedBookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);
            setBookmarks(savedBookmarks ? JSON.parse(savedBookmarks) : []);
        } catch (error) {
            console.error('Error loading bookmarks:', error);
        }
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadBookmarks();
        }, [])
    );

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        loadBookmarks();
    }, []);

    const handleClearAll = () => {
        Alert.alert(
            "Hapus Semua Bookmark",
            "Apakah Anda yakin ingin menghapus semua bookmark?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await AsyncStorage.removeItem(BOOKMARKS_KEY);
                            loadBookmarks();
                        } catch (error) {
                            console.error('Error clearing bookmarks:', error);
                        }
                    },
                },
            ]
        );
    };

    return (
        <Box flex={1} bg="$gray50">
            <Header title="Berita Tersimpan" />
            
            {bookmarks.length > 0 && (
                <HStack 
                    bg="$white" 
                    p="$3" 
                    justifyContent="space-between" 
                    alignItems="center"
                    borderBottomWidth={1}
                    borderBottomColor="$gray200"
                >
                    <Text color="$gray600" fontSize="$sm">
                        {bookmarks.length} berita tersimpan
                    </Text>
                    <Pressable onPress={handleClearAll}>
                        <HStack gap="$2" alignItems="center">
                            <Ionicons name="trash-outline" size={18} color="#EF4444" />
                            <Text color="$red500" fontSize="$sm">
                                Hapus Semua
                            </Text>
                        </HStack>
                    </Pressable>
                </HStack>
            )}
            
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <VStack pb="$4">
                    {bookmarks.length > 0 ? (
                        bookmarks.map((item, index) => (
                            <NewsCard key={index} item={item} source={item.source} />
                        ))
                    ) : (
                        <EmptyState
                            icon="bookmark-outline"
                            title="Belum Ada Bookmark"
                            message="Simpan berita favorit Anda untuk dibaca nanti"
                        />
                    )}
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default Bookmarks;