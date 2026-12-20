import { StyleSheet } from "react-native"; // StyleSheet lets us write named, reusable styles

// A small palette of colors used by every screen
export const colors = {
  primary: "#1E5AA8", // main blue for buttons, titles and links
  background: "#F5F8FF", // very light blue page background
  white: "#FFFFFF", // white for cards and button text
  text: "#1A1A1A", // dark text
  muted: "#6B7280", // grey text for subtitles
  border: "#CBD5E1", // light grey border for input boxes
  error: "#D32F2F", // red for error messages
  errorBg: "#FDECEA", // light red background for the error banner
};

// Styles shared by Login, Signup and Home
export const commonStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, // whole screen, light background
  container: { flexGrow: 1, padding: 24, justifyContent: "center" }, // inner area with padding, centered vertically
  logoWrap: {
    alignSelf: "center", // center the circle horizontally
    width: 90, // circle width
    height: 90, // circle height
    borderRadius: 45, // half of the size makes it a circle
    backgroundColor: colors.white, // white circle behind the logo
    alignItems: "center", // center the logo horizontally inside
    justifyContent: "center", // center the logo vertically inside
    marginBottom: 16, // space below the circle
  },
  logo: { width: 50, height: 50 }, // logo picture size
  title: {
    fontSize: 26, // big heading
    fontWeight: "bold", // bold heading
    color: colors.primary, // blue heading
    textAlign: "center", // centered
    marginBottom: 4, // small gap below
  },
  subtitle: {
    fontSize: 14, // small grey line under the heading
    color: colors.muted, // grey
    textAlign: "center", // centered
    marginBottom: 24, // bigger gap before the form
  },
  fieldBox: { marginBottom: 14 }, // wrapper around one input + its error text
  input: {
    borderWidth: 1, // thin border
    borderColor: colors.border, // grey border
    backgroundColor: colors.white, // white box
    borderRadius: 8, // rounded corners
    padding: 12, // space inside the box
    fontSize: 16, // text size while typing
  },
  inputError: { borderColor: colors.error }, // added on top of input when there is an error: red border
  errorText: { color: colors.error, fontSize: 12, marginTop: 4 }, // small red message under an input
  banner: {
    backgroundColor: colors.errorBg, // light red box
    borderColor: colors.error, // red border
    borderWidth: 1, // thin border
    padding: 10, // space inside
    borderRadius: 8, // rounded corners
    marginBottom: 14, // gap below
  },
  bannerText: { color: colors.error, textAlign: "center" }, // red centered text inside the banner
  button: {
    backgroundColor: colors.primary, // blue button
    padding: 14, // space inside the button
    borderRadius: 8, // rounded corners
    alignItems: "center", // center the label
    marginTop: 6, // gap above
  },
  buttonText: { color: colors.white, fontWeight: "bold", fontSize: 16 }, // white bold label
  row: {
    flexDirection: "row", // put items side by side
    justifyContent: "center", // center them
    alignItems: "center", // align them vertically
    marginTop: 16, // gap above
  },
  linkText: { color: colors.primary, fontWeight: "bold", marginLeft: 5 }, // blue bold link text
});
