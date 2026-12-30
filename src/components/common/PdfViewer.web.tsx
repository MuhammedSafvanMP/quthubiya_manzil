import { StyleSheet, Text, View } from "react-native";

export default function PdfViewer({ uri }: { uri: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PDF viewer is not supported on web.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#64748B",
  },
});
