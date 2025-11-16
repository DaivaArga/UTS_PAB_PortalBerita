import { Box, Heading, Pressable, Center } from "@gluestack-ui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

const CategoryCard = ({ category }) => {
    const router = useRouter();

    const handlePress = () => {
        router.push({
            pathname: "/category-news",
            params: {
                categoryId: category.id,
                categoryName: category.name,
                endpoint: category.endpoint,
                source: category.source, // Tambahan untuk Berita Indo API
            },
        });
    };

    const colors = [
        '$blue500', '$red500', '$green500', '$orange500',
        '$purple500', '$pink500', '$cyan500', '$teal500'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    return (
        <Pressable onPress={handlePress} flex={1}>
            <Box
                bg={randomColor}
                m="$2"
                p="$4"
                borderRadius="$lg"
                minHeight={120}
                shadowColor="$black"
                shadowOffset={{ width: 0, height: 2 }}
                shadowOpacity={0.2}
                shadowRadius={4}
            >
                <Center flex={1} gap="$2">
                    <Ionicons name={category.icon} size={32} color="white" />
                    <Heading size="sm" color="$white" textAlign="center">
                        {category.name}
                    </Heading>
                </Center>
            </Box>
        </Pressable>
    );
};

export default CategoryCard;
