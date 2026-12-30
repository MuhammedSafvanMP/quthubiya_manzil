import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import dhikruData from "@/constants/dhikru.json";
import SearchBar from "@/components/common/searchBar";
import AppBar from "@/components/common/AppBar";

const getLabel = (item: any): string => item?.text ?? item?.title ?? "";

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();


    // Find main category using its actual JSON ID
  const categoryItem : any = dhikruData.list_items.find(
    (item: any) => String(item.id) === String(category)
  );
  
  const subItems: any = categoryItem?.sub_items ?? [];

  const [search, setSearch] = useState("");

  const filtered = subItems.filter((item: any) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const name = getLabel(item).toLowerCase();
    const keywords = Array.isArray(item.search_keywords)
      ? item.search_keywords.map((k: string) => k.toLowerCase())
      : [];
    return name.includes(q) || keywords.some((k: string) => k.includes(q));
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppBar title={getLabel(categoryItem)} showBack={true} />
      <View style={styles.container}>

        <FlatList
          data={filtered}
          keyExtractor={(_, i) => String(i)}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const realIndex = subItems.indexOf(item);
            return (
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.row}
            
                onPress={() =>
  router.push({
    pathname: "/screen/dhikru/category/[category]/item/[item]",
    params: {
      category: String(category),
      item: String(item?.id),
    },
  })
}
              >
                <View style={styles.rowInner}>
                  <Text style={styles.label}>{getLabel(item)}</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="#6B7280"
                  />
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAFAFA" },
  container: { flex: 1, backgroundColor: "#FAFAFA", paddingHorizontal: 20 },
  listContent: { paddingBottom: 20 },
  row: { borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  rowInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  label: { flex: 1, fontSize: 15, color: "#111827", textAlign: "right" },
});