import * as Notifications from "expo-notifications";
import { SplashScreen, Stack } from "expo-router";
import { DrawerProvider } from "../lib/context/global";
import { useEffect, useState } from "react";
import CustomSplashScreen from "@/components/common/splashScreen";
import { initDhikrDatabase } from "@/database/dhikrDatabase";

export default function RootLayout() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

    const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initDhikrDatabase();
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  return (
    <DrawerProvider>
      {isLoading ? <CustomSplashScreen /> : <Stack screenOptions={{ headerShown: false }} />}
    </DrawerProvider>
  );
}
