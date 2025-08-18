export const common = {
  primary: "#FF0054",
  secondary: "#6C757D",
  gradientStart: "#4B0082",
  gradientEnd: "#FF4500",
  success: "#28A745",
  error: "#DC3545",
  white: "#FFFFFF"
};

export type Theme = {
  mode: "light" | "dark";
  background: string;
  text: string;
  textSecondary: string;
  card: string;
} & typeof common;

export const lightTheme: Theme = {
  ...common,
  mode: "light",
  background: "#FFFFFF",
  text: "#212529",
  textSecondary: "#6C757D",
  card: "#F8F9FA"
};

export const darkTheme: Theme = {
  ...common,
  mode: "dark",
  background: "#212529",
  text: "#FFFFFF",
  textSecondary: "#CED4DA",
  card: "#2C3034"
};
