import { StyleSheet, View } from "react-native";
import Pdf from "react-native-pdf";

export default function PdfViewer({ uri }: { uri: string }) {
  return (
    <View style={styles.container}>
      <Pdf
        source={{
          uri,
          cache: true,
        }}
        style={styles.pdf}
        trustAllCerts={false}
        onError={(error: any) => console.log("PDF render error:", error)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9EDEA",
  },
  pdf: {
    flex: 1,
    width: "100%",
    backgroundColor: "#E9EDEA",
  },
});
