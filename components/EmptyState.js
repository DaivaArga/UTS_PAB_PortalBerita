import { Center, VStack, Heading, Text } from "@gluestack-ui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";

const EmptyState = ({ 
    icon = "newspaper-outline", 
    title = "Tidak Ada Berita", 
    message = "Belum ada berita yang tersedia" 
}) => {
    return (
        <Center flex={1} bg="$gray50" p="$6">
            <VStack gap="$4" alignItems="center">
                <Ionicons name={icon} size={64} color="#999" />
                <Heading size="lg" textAlign="center" color="$gray700">
                    {title}
                </Heading>
                <Text textAlign="center" color="$gray600">
                    {message}
                </Text>
            </VStack>
        </Center>
    );
};

export default EmptyState;