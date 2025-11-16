import { Box, ScrollView, VStack, Heading, Text } from "@gluestack-ui/themed";
import { Header, CategoryCard } from "../../components";

// Kategori berdasarkan sumber berita
const CATEGORIES = [
    // CNN Categories
    { id: 'cnn-nasional', name: 'CNN Nasional', icon: 'flag-outline', endpoint: 'nasional', source: 'cnn' },
    { id: 'cnn-internasional', name: 'CNN Internasional', icon: 'globe-outline', endpoint: 'internasional', source: 'cnn' },
    { id: 'cnn-ekonomi', name: 'CNN Ekonomi', icon: 'trending-up-outline', endpoint: 'ekonomi', source: 'cnn' },
    { id: 'cnn-olahraga', name: 'CNN Olahraga', icon: 'football-outline', endpoint: 'olahraga', source: 'cnn' },
    { id: 'cnn-teknologi', name: 'CNN Teknologi', icon: 'laptop-outline', endpoint: 'teknologi', source: 'cnn' },
    
    // CNBC Categories
    { id: 'cnbc-market', name: 'CNBC Market', icon: 'stats-chart-outline', endpoint: 'market', source: 'cnbc' },
    { id: 'cnbc-investment', name: 'CNBC Investment', icon: 'cash-outline', endpoint: 'investment', source: 'cnbc' },
    { id: 'cnbc-entrepreneur', name: 'CNBC Entrepreneur', icon: 'business-outline', endpoint: 'entrepreneur', source: 'cnbc' },
    
    // Republika Categories
    { id: 'republika-news', name: 'Republika News', icon: 'newspaper-outline', endpoint: 'news', source: 'republika' },
    { id: 'republika-khazanah', name: 'Republika Khazanah', icon: 'book-outline', endpoint: 'khazanah', source: 'republika' },
    
    // Tempo Categories
    { id: 'tempo-nasional', name: 'Tempo Nasional', icon: 'flag-outline', endpoint: 'nasional', source: 'tempo' },
    { id: 'tempo-bisnis', name: 'Tempo Bisnis', icon: 'briefcase-outline', endpoint: 'bisnis', source: 'tempo' },
    { id: 'tempo-metro', name: 'Tempo Metro', icon: 'business-outline', endpoint: 'metro', source: 'tempo' },
    
    // Antara Categories
    { id: 'antara-politik', name: 'Antara Politik', icon: 'people-outline', endpoint: 'politik', source: 'antara' },
    { id: 'antara-hukum', name: 'Antara Hukum', icon: 'gavel-outline', endpoint: 'hukum', source: 'antara' },
    { id: 'antara-ekonomi', name: 'Antara Ekonomi', icon: 'trending-up-outline', endpoint: 'ekonomi', source: 'antara' },
];

const Categories = () => {
    return (
        <Box flex={1} bg="$gray50">
            <Header title="Kategori Berita" />
            
            <ScrollView>
                <VStack p="$2" pb="$4">
                    <VStack p="$3" gap="$1">
                        <Heading size="sm" color="$gray700">
                            Pilih Kategori Berita
                        </Heading>
                        <Text fontSize="$xs" color="$gray600">
                            {CATEGORIES.length} kategori tersedia dari berbagai sumber
                        </Text>
                    </VStack>
                    
                    <VStack>
                        {CATEGORIES.map((category, index) => (
                            <CategoryCard key={index} category={category} />
                        ))}
                    </VStack>
                </VStack>
            </ScrollView>
        </Box>
    );
};

export default Categories;
