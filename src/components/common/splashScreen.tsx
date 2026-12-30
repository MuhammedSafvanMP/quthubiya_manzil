import { Dimensions, Image, StyleSheet, View } from "react-native";

const { height } = Dimensions.get("window");

export default function CustomSplashScreen() {
  return (
    <View style={styles.container}>
      {/* Main App Logo */}
      <View style={styles.center}>
        <Image
          source={require("../../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Company Branding */}
      <View style={styles.bottom}>
        <Image
          source={require("../../../assets/company.png")}
          style={styles.companyLogo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 210,
    height: 210,
  },

  bottom: {
    position: "absolute",
    bottom: height * 0.07,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  from: {
    fontSize: 15,
    color: "#ffff",
    marginBottom: 5,
  },

  companyLogo: {
    width: 130,
    height: 130,
  },
});
