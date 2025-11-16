import {
    Box,
    Heading,
    Text,
    Pressable,
    VStack,
    HStack,
    Image,
} from "@gluestack-ui/themed";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";

const NewsCard = ({ item, source }) => {
    const router = useRouter();

    const handlePress = () => {
        router.push({
            pathname: "/article-detail",
            params: {
                title: item.title,
                link: item.link,
                image: item.image || item.thumbnail || '',
                description: item.description || item.contentSnippet || '',
                isoDate: item.isoDate || item.pubDate || new Date().toISOString(),
                source: source || 'Berita',
            },
        });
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
        <Pressable onPress={handlePress}>
            <Box
                borderWidth={1}
                borderColor="$gray200"
                borderRadius="$lg"
                m="$2"
                bg="$white"
                overflow="hidden"
                shadowColor="$black"
                shadowOffset={{ width: 0, height: 2 }}
                shadowOpacity={0.1}
                shadowRadius={4}
            >
                {(item.image || item.thumbnail) && (
                    <Image
                        source={{ uri: item.image || item.thumbnail }}
                        alt={item.title}
                        style={{ width: '100%', height: 200 }}
                        resizeMode="cover"
                    />
                )}
                
                <VStack p="$4" gap="$2">
                    <Heading size="md" numberOfLines={3}>
                        {item.title}
                    </Heading>
                    
                    {(item.description || item.contentSnippet) && (
                        <Text fontSize="$sm" color="$gray600" numberOfLines={2}>
                            {item.description || item.contentSnippet}
                        </Text>
                    )}

                    <HStack justifyContent="space-between" alignItems="center" mt="$2">
                        <HStack alignItems="center" gap="$2">
                            <Ionicons name="time-outline" size={16} color="#666" />
                            <Text fontSize="$xs" color="$gray500">
                                {formatDate(item.isoDate || item.pubDate)}
                            </Text>
                        </HStack>

                        {source && (
                            <Text fontSize="$xs" color="$blue600" fontWeight="$bold">
                                {source}
                            </Text>
                        )}
                    </HStack>
                </VStack>
            </Box>
        </Pressable>
    );
};

export default NewsCard;
