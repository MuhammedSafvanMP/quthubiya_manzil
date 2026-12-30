import { router } from "expo-router";
import { useMemo, useState } from "react";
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

const getEnglishName = (item: any): string =>
  item?.name ?? item?.title ?? item?.text ?? "";

export default function DhikruScreen() {
  const [search, setSearch] = useState("");

  const data = Array.isArray(dhikruData?.list_items)
    ? dhikruData.list_items
    : [];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;

    return data.filter((item: any) => {
      const name = getEnglishName(item).toLowerCase();
      const keywords = Array.isArray(item.search_keywords)
        ? item.search_keywords.map((k: string) => k.toLowerCase())
        : [];
      return name.includes(q) || keywords.some((k: string) => k.includes(q));
    });
  }, [search, data]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppBar title="ദിക്‌റുകൾ" showBack={true} />
      <View style={styles.container}>
        <SearchBar title="Search dhikru" search={search} setSearch={setSearch} />

        {search.trim().length > 0 && (
          <Text style={styles.resultText}>
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} found
          </Text>
        )}

        <FlatList
          data={filtered}
          keyExtractor={(_, i) => String(i)}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={
            filtered.length === 0 ? styles.emptyList : styles.listContent
          }
          renderItem={({ item, index }) => {
            const hasArrow = item.has_arrow === true;
           

            return (
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.row}
                onPress={() => {
  if (hasArrow) {

    router.push({
      pathname: "/screen/dhikru/category/[category]",
      params: {
        category: String(item.id),
      },
    });
  } else {
    console.log("working");
    
    router.push({
      pathname: "/screen/dhikru/category/[category]/item/[item]",
      params: {
        category: String(item.id),
        item: "-1",
      },
    });
  }
}}
    
              >
                <View style={styles.rowInner}>
                  <View style={styles.number}>
                    <Text style={styles.numberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.label}>{getEnglishName(item)}</Text>
                  {hasArrow && (
                    <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                  )}
                </View>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No dhikru found</Text>
              <Text style={styles.emptyText}>
                Try searching another name or number.
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAFAFA" },
  container: { flex: 1, backgroundColor: "#FAFAFA", paddingHorizontal: 20 },
  resultText: { fontSize: 12, color: "#6B7280", marginBottom: 4, marginLeft: 4 },
  listContent: { paddingBottom: 20 },
  row: { borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  rowInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  number: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: { fontSize: 14, fontWeight: "600", color: "#FFF" },
  label: { flex: 1, fontSize: 15, color: "#111827", textAlign: "right" },
  emptyList: { flexGrow: 1 },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  emptyTitle: { fontSize: 17, fontWeight: "600", color: "#111827" },
  emptyText: { fontSize: 13, color: "#6B7280", marginTop: 6, textAlign: "center" },
});