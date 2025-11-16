import { Box, HStack, Heading, Pressable } from "@gluestack-ui/themed";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useNavigation } from "expo-router";

const Header = ({ title, withBack = false, withSearch = false }) => {
    const navigation = useNavigation();
    const trueGray900 = "#171717";

    return (
        <SafeAreaView edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor={trueGray900} />
            <Box bg="$blue600" p="$4">
                <HStack justifyContent="space-between" alignItems="center">
                    <HStack alignItems="center" flex={1}>
                        {withBack ? (
                            <Pressable onPress={() => navigation.goBack()} mr="$3">
                                <Ionicons name="arrow-back-outline" size={28} color="white" />
                            </Pressable>
                        ) : (
                            <Ionicons name="newspaper-outline" size={28} color="white" style={{ marginRight: 12 }} />
                        )}
                        <Heading color="$white" size="lg" numberOfLines={1}>
                            {title}
                        </Heading>
                    </HStack>
                    
                    {withSearch && (
                        <Pressable onPress={() => router.push('/search')} ml="$3">
                            <Ionicons name="search-outline" size={24} color="white" />
                        </Pressable>
                    )}
                </HStack>
            </Box>
        </SafeAreaView>
    );
};

export default Header;
