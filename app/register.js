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

const Register = () => {
    const router = useRouter();
    const { register } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async () => {
        // Validasi
        if (!name || !email || !password || !confirmPassword) {
            Alert.alert("Error", "Mohon isi semua field");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Error", "Password tidak cocok");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Error", "Password minimal 6 karakter");
            return;
        }

        setIsLoading(true);
        const result = await register(email, password, name);
        setIsLoading(false);

        if (result.success) {
            Alert.alert(
                "Berhasil",
                "Akun berhasil dibuat. Silakan login.",
                [
                    {
                        text: "OK",
                        onPress: () => router.replace("/login"),
                    },
                ]
            );
        } else {
            Alert.alert("Registrasi Gagal", result.error);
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
                    <Box pt="$12" pb="$6" px="$6">
                        <Center>
                            <Pressable onPress={() => router.back()} alignSelf="flex-start" mb="$4">
                                <Ionicons name="arrow-back" size={28} color="white" />
                            </Pressable>
                            <Box
                                bg="$white"
                                w={80}
                                h={80}
                                borderRadius="$full"
                                alignItems="center"
                                justifyContent="center"
                                mb="$4"
                            >
                                <Ionicons name="person-add" size={40} color="#2563eb" />
                            </Box>
                            <Heading size="2xl" color="$white" mb="$2">
                                Daftar Akun
                            </Heading>
                            <Text fontSize="$sm" color="$white" opacity={0.9}>
                                Buat akun baru untuk melanjutkan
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
                        <VStack gap="$4" mt="$2">
                            {/* Name Input */}
                            <VStack gap="$2">
                                <Text fontSize="$sm" fontWeight="$semibold">
                                    Nama Lengkap
                                </Text>
                                <Input>
                                    <InputField
                                        placeholder="John Doe"
                                        value={name}
                                        onChangeText={setName}
                                    />
                                </Input>
                            </VStack>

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
                                        placeholder="Minimal 6 karakter"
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

                            {/* Confirm Password Input */}
                            <VStack gap="$2">
                                <Text fontSize="$sm" fontWeight="$semibold">
                                    Konfirmasi Password
                                </Text>
                                <Input>
                                    <InputField
                                        placeholder="Ulangi password"
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                        secureTextEntry={!showConfirmPassword}
                                    />
                                    <Pressable
                                        onPress={() =>
                                            setShowConfirmPassword(!showConfirmPassword)
                                        }
                                        px="$3"
                                    >
                                        <Ionicons
                                            name={
                                                showConfirmPassword
                                                    ? "eye-off-outline"
                                                    : "eye-outline"
                                            }
                                            size={20}
                                            color="#666"
                                        />
                                    </Pressable>
                                </Input>
                            </VStack>

                            {/* Register Button */}
                            <Button
                                size="lg"
                                bg="$blue600"
                                mt="$4"
                                onPress={handleRegister}
                                isDisabled={isLoading}
                            >
                                <ButtonText>
                                    {isLoading ? "Memproses..." : "Daftar"}
                                </ButtonText>
                            </Button>

                            {/* Login Link */}
                            <Center mt="$4">
                                <Pressable onPress={() => router.back()}>
                                    <Text fontSize="$sm" color="$gray600">
                                        Sudah punya akun?{" "}
                                        <Text color="$blue600" fontWeight="$bold">
                                            Masuk
                                        </Text>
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

export default Register;