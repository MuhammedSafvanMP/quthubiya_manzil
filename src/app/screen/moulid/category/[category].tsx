import AppBar from "@/components/common/AppBar";
import moulidData from "@/constants/moulidh.json";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MoulidCategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<any[]>([]);
  const [title, setTitle] = useState("Moulidh");

  useEffect(() => {
    try {
      setLoading(true);

      const selectedCategory = moulidData.list_items.find(
        (item) => item.id === Number(category),
      );

      if (selectedCategory) {
        setTitle(selectedCategory.text);
        setItems(selectedCategory.sub_list_items ?? []);
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error("Moulid category error:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [category]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return items;

    return items.filter((item) => {
      return (
        item.text.toLowerCase().includes(query) ||
        item.id.toString().includes(query)
      );
    });
  }, [search, items]);

  console.log(filteredItems, "hiiii");

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#166534" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppBar title={title} showBack={true} />

      <View style={styles.container}>
        {/* <SearchBar title="Search" search={search} setSearch={setSearch} /> */}

        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={
            filteredItems.length === 0 ? styles.emptyList : styles.listContent
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.surah}

              onPress={() =>
                router.push({
                  pathname: "/screen/moulid/category/page/[id]",
                  params: {
                    id: item.id.toString(),
                    category: category.toString(),
                  },
                })
              }
            >
              <View style={styles.rowInner}>
                <View style={styles.number}>
                  <Text style={styles.numberText}>{item.id}</Text>
                </View>

                <Text style={styles.label}>{item.text}</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No items found</Text>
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
  safeArea: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAFA",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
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
  listContent: {
    paddingBottom: 20,
  },
  surah: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  number: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#111827",
  },
  emptyText: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 6,
    textAlign: "center",
  },
});
