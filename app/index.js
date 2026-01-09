import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { Box } from "@gluestack-ui/themed";
import SplashScreen from "../components/SplashScreen"; 
import { useAuth } from "../context/AuthContext"; 

export default function Index() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isSplashFinished, setIsSplashFinished] = useState(false);

  useEffect(() => {
    if (isSplashFinished && !loading) {
      if (user) {
        router.replace("/home");
      } else {
        router.replace("/login");
      }
    }
  }, [isSplashFinished, loading, user]);

  if (!isSplashFinished) {
    return (
      <SplashScreen onFinish={() => setIsSplashFinished(true)} />
    );
  }

  return <Box flex={1} bg="$white" />;
}