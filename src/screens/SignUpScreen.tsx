import React from "react";
import { View, TextInput, Image, I18nManager, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSignUp } from "../hooks/useSignUp";
import signUpStyles from "../styles/signUpStyles";
import Button from "../components/Button";
import AppText from "../components/AppText";

const SignUpScreen = () => {
  const {
    t,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    handleSignUp,
  } = useSignUp();

  return (
    <SafeAreaView style={signUpStyles.container} edges={["top", "left", "right"]}>


      <View style={signUpStyles.logoContainer}>
        <Image
          source={require("../../assets/images/splash-light.png")} // replace with your logo
          style={signUpStyles.logo}
          resizeMode="contain"
        />
        <AppText style={[signUpStyles.appName, { color: "#000", textAlign: "center" }]}>{t("welcome")}</AppText>
      </View>


      <AppText style={[signUpStyles.title, { textAlign: "center" }]}>
        {t("signup.title")}
      </AppText>


      <View style={signUpStyles.formContainer}>
        <TextInput
          style={[
            signUpStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("signup.name")}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <TextInput
          style={[
            signUpStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("signup.email")}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={[
            signUpStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("signup.password")}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={[
            signUpStyles.input,
            { textAlign: I18nManager.isRTL ? "right" : "left" },
          ]}
          placeholder={t("signup.confirmPassword")}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />


        <Button
          title={t("signup.submit")}
          onPress={handleSignUp}
          style={{ marginTop: 24 }}
        />

      </View>
    </SafeAreaView>
  );
};

export default SignUpScreen;
