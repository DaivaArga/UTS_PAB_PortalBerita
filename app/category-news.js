import { useState, useEffect, useCallback } from "react";
import { Box, ScrollView, VStack } from "@gluestack-ui/themed";
import { RefreshControl } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Header, NewsCard, LoadingScreen, EmptyState } from "../components";

const CategoryNews = () => {
    const params = useLocalSearchParams();
    const [news, setNews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchNews = async () => {
        try {
            if (!params.source || !params.endpoint) {
                console.error("Missing source or endpoint parameters");
                setNews([]);
                return;
            }

            setIsLoading(true);
            const url = `https://berita-indo-api-next.vercel.app/api/${params.source}-news/${params.endpoint}`;
            console.log("Fetching news from URL:", url);

            const response = await fetch(url);

            if (!response.ok) {
                if (response.status === 404) {
                    console.error("Resource not found (404). This might be an invalid source or endpoint.");
                    setNews([]);  // Set empty if 404 is returned
                } else {
                    console.error(`HTTP error! status: ${response.status}`);
                    setNews([]);
                }
                return;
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
    }, [params.endpoint, params.source]);

    useEffect(() => {
        fetchNews();
    }, [params.endpoint, params.source]);

    if (isLoading && !refreshing) {
        return <LoadingScreen />;
    }

    return (
        <Box flex={1} bg="$gray50">
            <Header title={params.categoryName} withBack={true} />
            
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
                                source={params.source?.toUpperCase()}
                            />
                        ))
                    ) : (
                        <EmptyState
                            title="Tidak Ada Berita"
                            message={`Belum ada berita ${params.categoryName.toLowerCase()} yang tersedia`}
                        />
                    )}
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default CategoryNews;