import { Box, ScrollView, VStack, Heading, Text } from "@gluestack-ui/themed";
import { Header, SourceCard } from "../../components";

const NEWS_SOURCES = [
    {
        id: 'cnn',
        name: 'CNN Indonesia',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/cnn-news',
        color: '#CC0000'
    },
    {
        id: 'cnbc',
        name: 'CNBC Indonesia',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/cnbc-news',
        color: '#2E5C8A'
    },
    {
        id: 'republika',
        name: 'Republika',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/republika-news',
        color: '#00923F'
    },
    {
        id: 'tempo',
        name: 'Tempo',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/tempo-news',
        color: '#ED1C24'
    },
    {
        id: 'antara',
        name: 'Antara News',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/antara-news',
        color: '#1F4788'
    },
    {
        id: 'okezone',
        name: 'Okezone',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/okezone-news',
        color: '#F89C1C'
    },
    {
        id: 'kumparan',
        name: 'Kumparan',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/kumparan-news',
        color: '#00B8D4'
    },
    {
        id: 'tribun',
        name: 'Tribun News',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/tribun-news',
        color: '#E31E24'
    },
    {
        id: 'suara',
        name: 'Suara',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/suara-news',
        color: '#14B8A6'
    },
    {
        id: 'voa',
        name: 'VOA Indonesia',
        baseUrl: 'https://berita-indo-api-next.vercel.app/api/voa-news',
        color: '#4F46E5'
    }
];

const Sources = () => {
    return (
        <Box flex={1} bg="$gray50">
            <Header title="Sumber Berita" />
            
            <ScrollView>
                <VStack p="$2" pb="$4">
                    <VStack p="$3" gap="$1">
                        <Heading size="sm" color="$gray700">
                            Sumber Berita Terpercaya
                        </Heading>
                        <Text fontSize="$xs" color="$gray600">
                            {NEWS_SOURCES.length} sumber berita tersedia
                        </Text>
                    </VStack>
                    
                    <VStack>
                        {NEWS_SOURCES.map((source, index) => (
                            <SourceCard key={index} source={source} />
                        ))}
                    </VStack>
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default Sources;
