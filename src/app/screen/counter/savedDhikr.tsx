
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { Search, Pencil, Trash2, Plus, PenLine } from "lucide-react-native";

import {
  Dhikr,
  getAllDhikr,
  initDhikrDatabase,
  deleteDhikr,
} from "@/database/dhikrDatabase";

import { useDrawer } from "@/lib/context/global";
import BottomSheetCounterComponent from "@/components/common/BottomSheetCounter";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from "@/components/common/AppBar";

export default function SavedDhikrScreen() {
  const { openSheetFrorm } = useDrawer();

  const [dhikrList, setDhikrList] = useState<Dhikr[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [counts, setCounts] = useState(0);
  const [editingTitle, setEditingTitle] = useState("");

  // Load SQLite data
  const loadDhikr = useCallback(async () => {
    try {
      const data = await getAllDhikr();
      setDhikrList(data);
    } catch (error) {
      console.log("Get Dhikr Error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initDhikrDatabase().then(loadDhikr).catch((error) => {
      console.log("Database initialization error:", error);
      setLoading(false);
    });
  }, [loadDhikr]);

  useFocusEffect(
    useCallback(() => {
      loadDhikr();
    }, [loadDhikr])
  );

  // Search filter
  const filteredDhikr = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return dhikrList;

    return dhikrList.filter((item) =>
      item.title.toLowerCase().includes(query)
    );
  }, [search, dhikrList]);

  // Add counter
  const handleAdd = () => {
    setEditingId(null);
    setEditingTitle("");
    setCounts(0);
    openSheetFrorm();
  };

  // Edit counter
  const handleEdit = (item: Dhikr) => {
    setEditingId(item.id);
    setEditingTitle(item.title);
    setCounts(item.count);
    openSheetFrorm();
  };



  // Delete counter
  const handleDelete = (id: number) => {
    Alert.alert(
      "Delete Counter",
      "Are you sure you want to delete this counter?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDhikr(id);
              await loadDhikr();
            } catch (error) {
              console.log("Delete Dhikr Error:", error);
              Alert.alert("Error", "Unable to delete counter.");
            }
          },
        },
      ]
    );
  };

  return (
  
    <SafeAreaView style={styles.container}>
   
           <AppBar title="My Dhikru" />
        <StatusBar barStyle="auto" />

     
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>
            {dhikrList.length} saved counters
          </Text>
        </View>

        <Pressable style={styles.addButton} onPress={handleAdd}>
          <Plus size={21} color="#FFFFFF" />
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Dhikru..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* List */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#299E44"
          style={{ marginTop: 40 }}
        />
      ) : (
        <FlatList
          data={filteredDhikr}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshing={loading}
          onRefresh={loadDhikr}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardInfo}>
                <Text style={styles.itemTitle}>
                  {item.title}
                </Text>

                <Text style={styles.count}>
                  Count: {item.count}
                </Text>

            
              </View>

              <View style={styles.actions}>
                <Pressable
                  style={styles.editButton}
                  onPress={() => handleEdit(item)}
                >
                  <PenLine size={19} color="#299E44" />
                </Pressable>

                <Pressable
                  style={styles.deleteButton}
                  onPress={() => handleDelete(item.id)}
                >
                  <Trash2 size={19} color="#EF4444" />
                </Pressable>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                {search ? "No Dhikru Found" : "No Counters Yet"}
              </Text>
              <Text style={styles.emptyText}>
                {search
                  ? "Try another search."
                  : "Add your first Dhikru counter."}
              </Text>
            </View>
          }
        />
      )}

      {/* Add / Edit Bottom Sheet */}
      <BottomSheetCounterComponent
        headingText={editingId != null ? "Edit Counter" : "Add Counter"}
        editingId={editingId}
        counts={counts}
        setCounts={setCounts}
        initialTitle={editingTitle}
        onRefresh={loadDhikr}
      
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 18,

  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 5,
  },
  addButton: {
    backgroundColor: "#299E44",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  addText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  searchContainer: {
    height: 50,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
  },
  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  cardInfo: {
    flex: 1,
    marginRight: 10,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  count: {
    fontSize: 14,
    color: "#299E44",
    fontWeight: "600",
    marginTop: 7,
  },
  date: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  editButton: {
    width: 40,
    height: 40,
    backgroundColor: "#EAF7ED",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButton: {
    width: 40,
    height: 40,
    backgroundColor: "#FEF2F2",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 70,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#374151",
  },
  emptyText: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 8,
  },
});
