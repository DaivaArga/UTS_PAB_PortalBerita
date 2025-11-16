import { useState } from "react";
import {
    Box,
    ScrollView,
    VStack,
    Input,
    InputField,
    InputSlot,
    HStack,
    Pressable,
    Text,
} from "@gluestack-ui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "expo-router";
import { Header, NewsCard, EmptyState, LoadingScreen } from "../components";

const Search = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const sources = [
        "cnn-news",
        "cnbc-news",
        "tempo-news",
        "republika-news",
        "antara-news/hukum"
    ];

    const handleSearch = async () => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return;

        setIsSearching(true);
        setHasSearched(true);

        try {
            const allData = [];

            // Fetch semua sumber berita
            for (const src of sources) {
                const res = await fetch(`https://berita-indo-api-next.vercel.app/api/${src}`);
                const json = await res.json();

                if (json.data && Array.isArray(json.data)) {
                    allData.push(...json.data);
                }
            }

            // Filter berdasarkan judul atau deskripsi
            const filtered = allData.filter(item =>
                item.title?.toLowerCase().includes(query) ||
                item.description?.toLowerCase().includes(query)
            );

            setSearchResults(filtered);
        } catch (err) {
            console.log("Search error:", err);
            setSearchResults([]);
        }

        setIsSearching(false);
    };

    const clearSearch = () => {
        setSearchQuery("");
        setSearchResults([]);
        setHasSearched(false);
    };

    return (
        <Box flex={1} bg="$gray50">
            <Header title="Cari Berita" withBack={true} />

            <VStack bg="$white" p="$4" borderBottomWidth={1} borderBottomColor="$gray200">
                <Input size="lg" borderRadius="$full" bg="$gray100" borderWidth={0}>
                    <InputSlot pl="$3">
                        <Ionicons name="search-outline" size={20} color="#666" />
                    </InputSlot>

                    <InputField
                        placeholder="Cari berita..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                    />

                    {searchQuery.length > 0 && (
                        <InputSlot pr="$3">
                            <Pressable onPress={clearSearch}>
                                <Ionicons name="close-circle" size={20} color="#999" />
                            </Pressable>
                        </InputSlot>
                    )}
                </Input>

                <Pressable onPress={handleSearch} mt="$3">
                    <Box bg="$blue600" p="$3" borderRadius="$full" alignItems="center">
                        <Text color="$white" fontWeight="$bold">Cari Berita</Text>
                    </Box>
                </Pressable>
            </VStack>

            {isSearching ? (
                <LoadingScreen message="Mencari berita..." />
            ) : (
                <ScrollView>
                    <VStack pb="$4">
                        {hasSearched && searchResults.length > 0 ? (
                            <>
                                <HStack p="$4">
                                    <Text color="$gray600">
                                        {searchResults.length} hasil ditemukan
                                    </Text>
                                </HStack>

                                {searchResults.map((item, i) => (
                                    <NewsCard key={i} item={item} />
                                ))}
                            </>
                        ) : hasSearched ? (
                            <EmptyState
                                icon="search-outline"
                                title="Tidak Ada Hasil"
                                message={`Tidak ada berita cocok dengan "${searchQuery}"`}
                            />
                        ) : (
                            <EmptyState
                                icon="search-outline"
                                title="Cari Berita"
                                message="Masukkan kata kunci untuk mencari berita"
                            />
                        )}
                    </VStack>
                </ScrollView>
            )}
        </Box>
    );
};

export default Search;
