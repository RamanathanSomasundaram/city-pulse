import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { useTranslation } from "react-i18next";
import { I18nManager } from "react-native";
import LanguageToggle from "../components/LanguageToggle";
import EventDetailScreen from "../screens/EventDetailScreen";
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SignUpScreen from "../screens/SignUpScreen";
import SplashScreen from "../screens/SplashScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useThemeCtx } from "../context/ThemeContext";
import FavoritesScreen from "../screens/FavoritesScreen";
import SettingsScreen from "../screens/SettingsScreen";

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  SignUp: undefined;
  Main: undefined;
  EventDetails: { eventId: string };
  Profile: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function Tabs() {
  const { theme } = useThemeCtx();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "transparent",
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: "#6C757D",
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: "home",
            Favorites: "heart",
            Profile: "person",
            Settings: "settings",
          };
          return <Ionicons name={map[route.name]} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const AppNavigator = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUpScreen}
        options={{ headerShown: true, title: t("signup.title") }}
      />
      <Stack.Screen
        name="Main"
        component={Tabs}
        options={({ navigation }) => ({
          title: t("events.title"),
          headerRight: () =>
            I18nManager.isRTL && (
              <LanguageToggle />
            ),
          headerLeft: () =>
            !(I18nManager.isRTL) && (
              <LanguageToggle />
            ),
        })}
      />
      <Stack.Screen
        name="EventDetails"
        component={EventDetailScreen}
        options={({ navigation }) => ({
          title: t("events.details"),
        })}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
