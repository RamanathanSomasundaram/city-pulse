import { StyleSheet } from "react-native";

const signUpStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
  logoContainer: {
    alignItems: "center",
    marginVertical: 40,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 12,
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 24,
  },
  formContainer: {
    flex: 1,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 16,
    fontSize: 16,
  },
});

export default signUpStyles;
