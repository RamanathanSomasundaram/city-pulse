import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Text, View, Image, useColorScheme } from "react-native";
import { useDispatch } from "react-redux";
import { checkUserSession } from "../redux/slices/authSlice";
import { AppDispatch } from "../redux/store";
import splashStyles from "../styles/splashStyles";

import type { StackNavigationProp } from "@react-navigation/stack";

type SplashScreenProps = {
  navigation: StackNavigationProp<any>;
};

const SplashScreen = ({ navigation }: SplashScreenProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        await dispatch(checkUserSession()).unwrap();
        navigation.replace("Main");
      } catch {
        navigation.replace("Login");
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [dispatch, navigation]);

  return (
    <View style={splashStyles.container}>
      <Image
        source={
          colorScheme === 'dark'
            ? require('../../assets/images/splash-dark.png')
            : require('../../assets/images/splash-light.png')
        }
        style={{ width: 200, height: 200, resizeMode: 'cover' }}
      />
      <Text style={splashStyles.title}>{t("welcome")}</Text>
    </View>
  );
};

export default SplashScreen;
