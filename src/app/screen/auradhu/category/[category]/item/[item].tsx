
import React, { useMemo } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import auraduData from "@/constants/auradu.json";
import AppBar from "@/components/common/AppBar";
import PdfViewer from "@/components/common/PdfViewer";

export default function DetailScreen() {
  const { category, item } = useLocalSearchParams<{
    category: string;
    item?: string;
  }>();

  // Find main category using actual ID
  const categoryItem = useMemo(
    () =>
      auraduData.list_items.find(
        (entry: any) => String(entry.id) === String(category)
      ),
    [category]
  );

  // Item is optional
  const selectedItem = useMemo(() => {
    if (!categoryItem) return null;

    if (!item || item === "-1") {
      return categoryItem;
    }

    return categoryItem.sub_list_items?.find(
      (entry: any) => String(entry.id) === String(item)
    );
  }, [categoryItem, item]);

  if (!selectedItem) {
    return (
      <SafeAreaView style={styles.container}>
        <AppBar title="ദിക്‌റുകൾ" showBack />
        <View style={styles.center}>
          <Text>Content not found</Text>
        </View>
      </SafeAreaView>
    );
  }
  console.log(selectedItem, "sele");
  

  return (
    <SafeAreaView style={styles.container}>
      <AppBar title={selectedItem.text} showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>{selectedItem.text}</Text>

        {selectedItem.pdf_url ? (
         
            <PdfViewer uri={selectedItem.pdf_url} />
          
        ) : (
          <View style={styles.emptyContent}>
            <Text style={styles.emptyText}>
              Content will be available soon.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    textAlign: "right",
    marginBottom: 20,
  },
  pdfText: {
    fontSize: 14,
    color: "#299E44",
  },
  emptyContent: {
    padding: 25,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
