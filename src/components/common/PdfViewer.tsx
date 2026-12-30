import { StyleSheet, Text, View } from "react-native";

export default function PdfViewer({ uri }: { uri: string }) {
  return (
    <View style={styles.container}>
      <Text>PDF viewer unavailable on this platform.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
