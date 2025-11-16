import { useState, useEffect, useCallback } from "react";
import { Box, ScrollView, VStack } from "@gluestack-ui/themed";
import { RefreshControl } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Header, NewsCard, LoadingScreen, EmptyState } from "../components";

const SourceNews = () => {
    const params = useLocalSearchParams();
    const [news, setNews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchNews = async () => {
        try {
            if (!params.baseUrl) {
                console.error("Base URL is missing");
                setNews([]);
                return;
            }

            console.log("Fetching news from URL:", params.baseUrl);  // Log the URL being used

            setIsLoading(true);
            const response = await fetch(params.baseUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error("Response is not JSON");
            }
            
            const data = await response.json();
            
            if (data.data && Array.isArray(data.data)) {
                setNews(data.data);
            } else {
                setNews([]);
            }
        } catch (error) {
            console.error('Error fetching news:', error.message);
            setNews([]);
        } finally {
            setIsLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchNews();
    }, [params.baseUrl]);

    useEffect(() => {
        fetchNews();
    }, [params.baseUrl]);

    if (isLoading && !refreshing) {
        return <LoadingScreen />;
    }

    return (
        <Box flex={1} bg="$gray50">
            <Header title={params.sourceName} withBack={true} />
            
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <VStack pb="$4">
                    {news.length > 0 ? (
                        news.map((item, index) => (
                            <NewsCard 
                                key={index} 
                                item={item} 
                                source={params.sourceName}
                            />
                        ))
                    ) : (
                        <EmptyState
                            title="Tidak Ada Berita"
                            message="Belum ada berita yang tersedia"
                        />
                    )}
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default SourceNews;
