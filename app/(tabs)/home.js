import { useState, useEffect, useCallback } from "react";
import { Box, ScrollView, VStack, HStack, Pressable, Text } from "@gluestack-ui/themed";
import { RefreshControl } from "react-native";
import { Header, NewsCard, LoadingScreen, EmptyState } from "../../components";

const Home = () => {
    const [news, setNews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedSource, setSelectedSource] = useState('cnn');

    // Tambahkan endpoint URL yang benar
    const sources = [
    { id: 'cnn', name: 'CNN', color: '$red600', endpoint: 'cnn-news/' },
    { id: 'cnbc', name: 'CNBC', color: '$blue600', endpoint: 'cnbc-news/' },
    { id: 'republika', name: 'Republika', color: '$green600', endpoint: 'republika-news/' },
    { id: 'tempo', name: 'Tempo', color: '$orange600', endpoint: 'tempo-news/' }, 
    { id: 'antara', name: 'Antara', color: '$purple600', endpoint: 'antara-news/hukum' },
    { id: 'okezone', name: 'Okezone', color: '$yellow600', endpoint: 'okezone-news/' },
    { id: 'kumparan', name: 'Kumparan', color: '$cyan600', endpoint: 'kumparan-news/' },
    { id: 'tribun', name: 'Tribun', color: '$pink600', endpoint: 'tribun-news/' },
    { id: 'suara', name: 'Suara', color: '$teal600', endpoint: 'suara-news/' },
    { id: 'voa', name: 'VOA', color: '$indigo600', endpoint: 'voa-news/' },
  ];

    const fetchNews = async (sourceId = selectedSource) => {
        try {
            setIsLoading(true);

            const source = sources.find(s => s.id === sourceId);
            if (!source) throw new Error("Source not found");

            const response = await fetch(
                `https://berita-indo-api-next.vercel.app/api/${source.endpoint}`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.data}`);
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
        fetchNews(selectedSource);
    }, [selectedSource]);

    useEffect(() => {
        fetchNews();
    }, [selectedSource]);

    const handleSourceChange = (sourceId) => {
        setSelectedSource(sourceId);
    };

    if (isLoading && !refreshing) {
        return <LoadingScreen />;
    }

    return (
        <Box flex={1} bg="$gray50">
            <Header title="Berita Indonesia" withSearch={true} />

            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {/* Source Filter */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{ backgroundColor: 'white' }}
                >
                    <HStack p="$3" gap="$2">
                        {sources.map((source) => (
                            <Pressable
                                key={source.id}
                                onPress={() => handleSourceChange(source.id)}
                            >
                                <Box
                                    bg={selectedSource === source.id ? source.color : "$white"}
                                    px="$4"
                                    py="$2"
                                    borderRadius="$full"
                                    borderWidth={1}
                                    borderColor={source.color}
                                >
                                    <Text
                                        color={selectedSource === source.id ? "$white" : source.color}
                                        fontWeight="$semibold"
                                        fontSize="$sm"
                                    >
                                        {source.name}
                                    </Text>
                                </Box>
                            </Pressable>
                        ))}
                    </HStack>
                </ScrollView>

                {/* News List */}
                <VStack pb="$4">
                    {news.length > 0 ? (
                        news.map((item, index) => (
                            <NewsCard
                                key={index}
                                item={item}
                                source={sources.find(s => s.id === selectedSource)?.name}
                            />
                        ))
                    ) : (
                        <EmptyState
                            title="Tidak Ada Berita"
                            message="Belum ada berita yang tersedia untuk sumber ini"
                        />
                    )}
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default Home;