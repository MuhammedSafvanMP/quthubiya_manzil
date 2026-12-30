
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState, useCallback } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import auraduData from "@/constants/auradu.json";
import SearchBar from "@/components/common/searchBar";
import AppBar from "@/components/common/AppBar";

const getLabel = (item: any): string =>
  item?.text ?? item?.title ?? "";

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();

  // Find main category using its actual JSON ID
  const categoryItem : any = auraduData.list_items.find(
    (item: any) => String(item.id) === String(category)
  );

  const subItems: any[] = categoryItem?.sub_list_items ?? [];

  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (!q) return subItems;

    return subItems.filter((item: any) => {
      const name = getLabel(item).toLowerCase();

      const keywords = Array.isArray(item.search_keywords)
        ? item.search_keywords.map((k: string) => k.toLowerCase())
        : [];

      return (
        name.includes(q) ||
        keywords.some((k: string) => k.includes(q))
      );
    });
  }, [search, subItems]);

  const renderItem = useCallback(
    ({ item, index }: { item: any, index: any }) => {
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.row}
          onPress={() => {
            router.push({
              pathname: "/screen/auradhu/category/[category]/item/[item]",
              params: {
                category: String(categoryItem.id),
                item: String(item.id),
              },
            });
          }}
        >
          <View style={styles.rowInner}>
                <View style={styles.number}>
                                <Text style={styles.numberText}>{index + 1}</Text>
                              </View>
            <Text style={styles.label}>{getLabel(item)}</Text>
          
          </View>
        </TouchableOpacity>
      );
    },
    [categoryItem]
  );

  if (!categoryItem) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <AppBar title="ദിക്‌റുകൾ" showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Category not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppBar title={getLabel(categoryItem)} showBack />

      <View style={styles.container}>
        <SearchBar
          title="Search"
          search={search}
          setSearch={setSearch}
        />

        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={7}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No items found</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  rowInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  label: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    textAlign: "right",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 16,
    color: "#6B7280",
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
});
