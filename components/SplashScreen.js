import React, { useEffect, useState } from "react";
import { Animated, Easing, Dimensions } from "react-native";
import { Box, VStack, Heading, Text, Center } from "@gluestack-ui/themed";
import Ionicons from "@expo/vector-icons/Ionicons";

// Ambil lebar layar untuk animasi background
const { width } = Dimensions.get("window");

const SplashScreen = ({ onFinish }) => {
  // 1. Siapkan variabel animasi (Nilai awal)
  const [fadeAnim] = useState(new Animated.Value(0)); // Transparan
  const [scaleAnim] = useState(new Animated.Value(0.8)); // Agak kecil
  const [moveAnim] = useState(new Animated.Value(20)); // Posisi agak ke bawah

  useEffect(() => {
    // 2. Jalankan animasi secara bersamaan (Parallel)
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(moveAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();

    // 3. Timer: Pindah halaman setelah 2.5 detik
    const timer = setTimeout(() => {
      if (onFinish) {
        onFinish();
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    // Menggunakan Gluestack Token ($blue600)
    <Box flex={1} bg="$blue600">
      
      {/* Hiasan Background (Lingkaran transparan) */}
      <Box position="absolute" top={-50} right={-50} opacity={0.1}>
        <Box w={200} h={200} bg="$white" borderRadius="$full" />
      </Box>
      <Box position="absolute" bottom={-100} left={-50} opacity={0.1}>
        <Box w={300} h={300} bg="$white" borderRadius="$full" />
      </Box>

      <Center flex={1}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { translateY: moveAnim }],
          }}
        >
          <VStack gap="$4" alignItems="center">
            {/* Bagian Logo (Kotak Putih dengan Icon) */}
            <Box
              bg="$white"
              p="$5"
              borderRadius="$2xl"
              shadowColor="$black"
              shadowOffset={{ width: 0, height: 4 }}
              shadowOpacity={0.2}
              shadowRadius={8}
              elevation={5} // Supaya ada bayangan di Android
            >
              <Ionicons name="newspaper-outline" size={64} color="#2563eb" />
            </Box>

            {/* Bagian Teks */}
            <VStack alignItems="center" gap="$1">
              <Heading color="$white" size="2xl" fontWeight="$bold">
                Portal Berita
              </Heading>
              <Text color="$white" size="md" opacity={0.8}>
                Update Terkini & Terpercaya
              </Text>
            </VStack>
          </VStack>
        </Animated.View>
      </Center>

      {/* Footer Version */}
      <Box position="absolute" bottom={40} w="$full" alignItems="center">
        <Text color="$white" size="xs" opacity={0.6}>
          v1.0.0 © 2026 UTS App
        </Text>
      </Box>
    </Box>
  );
};

export default SplashScreen;