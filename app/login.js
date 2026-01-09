import { useState } from "react";
import {
    Box,
    VStack,
    Heading,
    Text,
    Input,
    InputField,
    Button,
    ButtonText,
    Pressable,
    Center,
    ScrollView,
} from "@gluestack-ui/themed";
import { Alert, KeyboardAvoidingView, Platform } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const router = useRouter();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Mohon isi email dan password");
            return;
        }

        setIsLoading(true);
        const result = await login(email, password);
        setIsLoading(false);

        if (result.success) {
            router.replace("/home");
        } else {
            Alert.alert("Login Gagal", result.error);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <Box flex={1} bg="$blue600">
                    {/* Header Section */}
                    <Box pt="$16" pb="$8" px="$6">
                        <Center>
                            <Box
                                bg="$white"
                                w={80}
                                h={80}
                                borderRadius="$full"
                                alignItems="center"
                                justifyContent="center"
                                mb="$4"
                            >
                                <Ionicons name="newspaper" size={40} color="#2563eb" />
                            </Box>
                            <Heading size="2xl" color="$white" mb="$2">
                                Berita Indonesia
                            </Heading>
                            <Text fontSize="$sm" color="$white" opacity={0.9}>
                                Portal berita terpercaya Indonesia
                            </Text>
                        </Center>
                    </Box>

                    {/* Form Section */}
                    <Box
                        flex={1}
                        bg="$white"
                        borderTopLeftRadius="$3xl"
                        borderTopRightRadius="$3xl"
                        p="$6"
                    >
                        <VStack gap="$4" mt="$4">
                            <Heading size="xl">Masuk</Heading>
                            <Text fontSize="$sm" color="$gray600">
                                Masuk untuk melanjutkan
                            </Text>

                            {/* Email Input */}
                            <VStack gap="$2">
                                <Text fontSize="$sm" fontWeight="$semibold">
                                    Email
                                </Text>
                                <Input>
                                    <InputField
                                        placeholder="email@example.com"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                    />
                                </Input>
                            </VStack>

                            {/* Password Input */}
                            <VStack gap="$2">
                                <Text fontSize="$sm" fontWeight="$semibold">
                                    Password
                                </Text>
                                <Input>
                                    <InputField
                                        placeholder="••••••••"
                                        value={password}
                                        onChangeText={setPassword}
                                        secureTextEntry={!showPassword}
                                    />
                                    <Pressable
                                        onPress={() => setShowPassword(!showPassword)}
                                        px="$3"
                                    >
                                        <Ionicons
                                            name={showPassword ? "eye-off-outline" : "eye-outline"}
                                            size={20}
                                            color="#666"
                                        />
                                    </Pressable>
                                </Input>
                            </VStack>

                            {/* Login Button */}
                            <Button
                                size="lg"
                                bg="$blue600"
                                mt="$4"
                                onPress={handleLogin}
                                isDisabled={isLoading}
                            >
                                <ButtonText>
                                    {isLoading ? "Memproses..." : "Masuk"}
                                </ButtonText>
                            </Button>

                            {/* Register Link */}
                            <Center mt="$4">
                                <Pressable onPress={() => router.push("/register")}>
                                    <Text fontSize="$sm" color="$gray600">
                                        Belum punya akun?{" "}
                                        <Text color="$blue600" fontWeight="$bold">
                                            Daftar
                                        </Text>
                                    </Text>
                                </Pressable>
                            </Center>

                            {/* Guest Mode */}
                            <Center mt="$4">
                                <Pressable onPress={() => router.replace("/home")}>
                                    <Text fontSize="$sm" color="$gray500">
                                        Lanjutkan tanpa akun
                                    </Text>
                                </Pressable>
                            </Center>
                        </VStack>
                    </Box>
                </Box>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default Login;