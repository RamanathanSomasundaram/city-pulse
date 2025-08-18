import React from "react";
import {
  ActivityIndicator,
  I18nManager,
  TextInput,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LanguageToggle from "../components/LanguageToggle";
import { useLogin } from "../hooks/useLogin";
import loginStyles from "../styles/loginStyles";
import Button from "../components/Button";
import AppText from "../components/AppText";

const LoginScreen = () => {
  const {
    t,
    loading,
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
    handleSignUp,
  } = useLogin();


  return (
    <SafeAreaView style={loginStyles.container} edges={["top", "left", "right"]}>

      <View style={loginStyles.topRow}>
        <LanguageToggle />
      </View>


      <View style={loginStyles.logoContainer}>
        <Image
          source={require("../../assets/images/splash-light.png")} // replace with your logo
          style={loginStyles.logo}
          resizeMode="contain"
        />
        <AppText style={[loginStyles.appName, { color: "#000", textAlign: "center" }]}>{t("welcome")}</AppText>
      </View>


      <View style={loginStyles.formContainer}>
        <TextInput
          style={[
            loginStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("login.email")}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={[
            loginStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("login.password")}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {loading ? (
          <ActivityIndicator size="large" color="#FF0054" style={{ marginTop: 20 }} />
        ) : (
          <>
            <Button
              title={t("login.submit")}
              onPress={handleLogin}
              style={{ marginTop: 20 }}
            />
            <TouchableOpacity onPress={handleSignUp} style={{ marginTop: 16 }}>
              <AppText style={{ color: "#000", textAlign: "center" }}>
                {t("login.signupButton")}
              </AppText>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
