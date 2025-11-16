import { Box, Heading, Text, Pressable, VStack, Center } from "@gluestack-ui/themed";
import { useRouter } from "expo-router";

const SourceCard = ({ source }) => {
    const router = useRouter();

    const handlePress = () => {
        router.push({
            pathname: "/source-news",
            params: {
                sourceId: source.id,
                sourceName: source.name,
                baseUrl: source.baseUrl,
                color: source.color,
            },
        });
    };

    return (
        <Pressable onPress={handlePress}>
            <Box
                borderWidth={2}
                borderColor={source.color}
                borderRadius="$lg"
                m="$2"
                p="$4"
                bg="$white"
                minHeight={120}
                shadowColor="$black"
                shadowOffset={{ width: 0, height: 2 }}
                shadowOpacity={0.1}
                shadowRadius={4}
            >
                <Center flex={1}>
                    <VStack gap="$2" alignItems="center">
                        <Box
                            bg={source.color}
                            w={60}
                            h={60}
                            borderRadius="$full"
                            alignItems="center"
                            justifyContent="center"
                        >
                            <Text fontSize="$2xl" fontWeight="$bold" color="$white">
                                {source.name.charAt(0)}
                            </Text>
                        </Box>
                        <Heading size="sm" textAlign="center" numberOfLines={2}>
                            {source.name}
                        </Heading>
                    </VStack>
                </Center>
            </Box>
        </Pressable>
    );
};

export default SourceCard;