

import { Tabs } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import {
  BookOpen,
  Calendar,
  CircleUser,
  Home,
  Settings
} from "lucide-react-native";
import { Platform } from "react-native";

import { Pressable } from "react-native";

const CustomTabBarButton = ({ children, onPress }: any) => (
  <Pressable
    onPress={onPress}
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {children}
  </Pressable>
);

export default function TabLayout() {
  return Platform.OS === "android" ? (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#4d2acb",
        tabBarInactiveTintColor: "#000000",
        tabBarStyle: {
          backgroundColor: "#ffffff",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />



      <Tabs.Screen
        name="quran"
        options={{
          title: "Quran",
          tabBarIcon: ({ color, size }) => (
            <BookOpen color={color} size={size} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Settings color={color} size={size} />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />
    </Tabs>
  ) : (
    <NativeTabs
      labelVisibilityMode="unlabeled"
      backgroundColor="#FFFFFF"
      iconColor={{
        default: "#000000",
        selected: "#4d2acb",
      }}
      indicatorColor="transparent"
      rippleColor="transparent"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label hidden />
        <NativeTabs.Trigger.Icon sf="house" md="home" />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="quran">
        <NativeTabs.Trigger.Label hidden />
        <NativeTabs.Trigger.Icon
          sf="book"
          md="auto_stories"
        />
        <NativeTabs.Trigger.Label>Quran</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

   
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label hidden />
        <NativeTabs.Trigger.Icon sf="gearshape" md="settings" />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

    </NativeTabs>
  );
}



