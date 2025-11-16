import { Center, Spinner, VStack, Text } from "@gluestack-ui/themed";

const LoadingScreen = ({ message = "Memuat berita..." }) => {
    return (
        <Center flex={1} bg="$gray50">
            <VStack gap="$4" alignItems="center">
                <Spinner size="large" color="$blue600" />
                <Text color="$gray600">{message}</Text>
            </VStack>
        </Center>
    );
};

export default LoadingScreen;