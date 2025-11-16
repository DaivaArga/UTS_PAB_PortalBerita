import { useState, useEffect } from "react";
import {
    Box,
    ScrollView,
    VStack,
    Heading,
    Text,
    Image,
    HStack,
    Pressable,
} from "@gluestack-ui/themed";
import { Linking, Share, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Header } from "../components";

const BOOKMARKS_KEY = '@berita_bookmarks';
const READING_HISTORY_KEY = '@berita_reading_history';

const ArticleDetail = () => {
    const params = useLocalSearchParams();
    const [isBookmarked, setIsBookmarked] = useState(false);

    useEffect(() => {
        checkBookmark();
        addToHistory();
    }, []);

    const checkBookmark = async () => {
        try {
            const bookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);
            const bookmarksList = bookmarks ? JSON.parse(bookmarks) : [];
            const bookmarked = bookmarksList.some(item => item.link === params.link);
            setIsBookmarked(bookmarked);
        } catch (error) {
            console.error('Error checking bookmark:', error);
        }
    };

    const addToHistory = async () => {
        try {
            const article = {
                title: params.title,
                link: params.link,
                image: params.image,
                description: params.description,
                isoDate: params.isoDate,
                source: params.source,
                readAt: new Date().toISOString()
            };

            const history = await AsyncStorage.getItem(READING_HISTORY_KEY);
            const historyList = history ? JSON.parse(history) : [];
            const filtered = historyList.filter(item => item.link !== params.link);
            const newHistory = [article, ...filtered].slice(0, 50);
            await AsyncStorage.setItem(READING_HISTORY_KEY, JSON.stringify(newHistory));
        } catch (error) {
            console.error('Error adding to history:', error);
        }
    };

    const handleBookmark = async () => {
        try {
            const article = {
                title: params.title,
                link: params.link,
                image: params.image,
                description: params.description,
                isoDate: params.isoDate,
                source: params.source,
            };

            const bookmarks = await AsyncStorage.getItem(BOOKMARKS_KEY);
            const bookmarksList = bookmarks ? JSON.parse(bookmarks) : [];

            if (isBookmarked) {
                const filtered = bookmarksList.filter(item => item.link !== params.link);
                await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filtered));
                setIsBookmarked(false);
                Alert.alert("Info", "Berita dihapus dari bookmark");
            } else {
                const newBookmarks = [{ ...article, bookmarkedAt: new Date().toISOString() }, ...bookmarksList];
                await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newBookmarks));
                setIsBookmarked(true);
                Alert.alert("Sukses", "Berita ditambahkan ke bookmark");
            }
        } catch (error) {
            console.error('Error handling bookmark:', error);
        }
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `${params.title}\n\n${params.link}`,
                title: params.title,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleOpenInBrowser = async () => {
        try {
            await WebBrowser.openBrowserAsync(params.link);
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Tidak dapat membuka link");
        }
    };

    const formatDate = (dateString) => {
        try {
            return formatDistanceToNow(new Date(dateString), {
                addSuffix: true,
                locale: id
            });
        } catch {
            return 'Baru saja';
        }
    };

    return (
        <Box flex={1} bg="$white">
            <Header title="Detail Berita" withBack={true} />

            <ScrollView>
                <VStack>
                    {params.image && (
                        <Image
                            source={{ uri: params.image }}
                            alt={params.title}
                            style={{ width: '100%', height: 250 }}
                            resizeMode="cover"
                        />
                    )}

                    <VStack p="$4" gap="$3">
                        {/* Source and Date */}
                        <HStack justifyContent="space-between" alignItems="center">
                            {params.source && (
                                <Text fontSize="$sm" color="$blue600" fontWeight="$bold">
                                    {params.source}
                                </Text>
                            )}
                            <HStack alignItems="center" gap="$2">
                                <Ionicons name="time-outline" size={16} color="#666" />
                                <Text fontSize="$xs" color="$gray500">
                                    {formatDate(params.isoDate)}
                                </Text>
                            </HStack>
                        </HStack>

                        {/* Title */}
                        <Heading size="xl">{params.title}</Heading>

                        {/* Description */}
                        {params.description && (
                            <Text fontSize="$md" color="$gray700" lineHeight="$xl">
                                {params.description}
                            </Text>
                        )}

                        {/* Action Buttons */}
                        <HStack gap="$3" mt="$2">
                            <Pressable onPress={handleBookmark} flex={1}>
                                <Box
                                    bg={isBookmarked ? "$blue600" : "$gray100"}
                                    p="$3"
                                    borderRadius="$lg"
                                    alignItems="center"
                                >
                                    <HStack gap="$2" alignItems="center">
                                        <Ionicons
                                            name={isBookmarked ? "bookmark" : "bookmark-outline"}
                                            size={20}
                                            color={isBookmarked ? "white" : "#333"}
                                        />
                                        <Text
                                            color={isBookmarked ? "$white" : "$gray700"}
                                            fontWeight="$semibold"
                                        >
                                            {isBookmarked ? "Tersimpan" : "Simpan"}
                                        </Text>
                                    </HStack>
                                </Box>
                            </Pressable>

                            <Pressable onPress={handleShare} flex={1}>
                                <Box
                                    bg="$gray100"
                                    p="$3"
                                    borderRadius="$lg"
                                    alignItems="center"
                                >
                                    <HStack gap="$2" alignItems="center">
                                        <Ionicons name="share-outline" size={20} color="#333" />
                                        <Text color="$gray700" fontWeight="$semibold">
                                            Bagikan
                                        </Text>
                                    </HStack>
                                </Box>
                            </Pressable>
                        </HStack>

                        {/* Read Full Article Button */}
                        <Pressable onPress={handleOpenInBrowser} mt="$2">
                            <Box
                                bg="$blue600"
                                p="$4"
                                borderRadius="$lg"
                                alignItems="center"
                            >
                                <HStack gap="$2" alignItems="center">
                                    <Ionicons name="open-outline" size={20} color="white" />
                                    <Text color="$white" fontWeight="$bold" fontSize="$md">
                                        Baca Artikel Lengkap
                                    </Text>
                                </HStack>
                            </Box>
                        </Pressable>

                        {/* Disclaimer */}
                        <Box
                            bg="$gray100"
                            p="$3"
                            borderRadius="$lg"
                            mt="$2"
                        >
                            <Text fontSize="$xs" color="$gray600" textAlign="center">
                                Klik tombol di atas untuk membaca artikel lengkap di situs sumber
                            </Text>
                        </Box>
                    </VStack>
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default ArticleDetail;