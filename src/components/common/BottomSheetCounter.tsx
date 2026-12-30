
import { useEffect, useRef, useState } from "react";

import BottomSheet, {
  BottomSheetView,
} from "@expo/ui/community/bottom-sheet";

import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
} from "react-native";

import { X } from "lucide-react-native";
import { useDrawer } from "@/lib/context/global";
import { addDhikr, getAllDhikr, updateDhikr } from "@/database/dhikrDatabase";

type Props = {
  headingText: string;
  onSubmit?: (data: { title: string; count: number }) => void;
  counts: any
  editingId?: any,
  setCounts?: any
  initialTitle?: string
  onRefresh?: () => Promise<void>;
};

export default function BottomSheetCounterComponent({
  headingText,
  onSubmit,
  counts,
  setCounts,
  editingId,
  initialTitle = "",
   onRefresh,
}: Props) {
  const {
    sheetRefCountForm,
    setDropDownShow,
  } = useDrawer();


  

  const [title, setTitle] = useState("" );
  const [count, setCount] = useState(String(counts ?? 0));

  const isSelecting = useRef(false);

  const closeSheet = () => {
    sheetRefCountForm.current?.close();
    setDropDownShow(false);
  };

useEffect(() => {
  setCount(String(counts ?? 0));
  setTitle(initialTitle ?? "");
}, [counts, initialTitle, editingId]);



const handleSave = async () => {
  const trimmedTitle = title.trim();
  const numericCount = Number(count);

  if (!trimmedTitle) {
    Alert.alert("Required", "Please enter counter title.");
    return;
  }

  if (
    count.trim() === "" ||
    !Number.isSafeInteger(numericCount) ||
    numericCount <= 0
  ) {
    Alert.alert("Invalid Count", "Please enter a valid count.");
    return;
  }

  try {
  

    if (editingId != null) {
      const result = await updateDhikr(
        editingId,
        trimmedTitle,
        numericCount
      );

      console.log("Update result:", result);
    } else {
      const result = await addDhikr(
        trimmedTitle,
        numericCount
      );
    }

    await onRefresh?.();

    setTitle("");
    setCount("0");
    setCounts(0);

    closeSheet();

  } catch (error) {
    console.log("Dhikr save error:", error);
    Alert.alert("Error", "Unable to save counter.");
  }
};

  return (
    <View>
      <BottomSheet
        ref={sheetRefCountForm}
        index={-1}
        snapPoints={["25%", "50%", "90%"]}
        enablePanDownToClose
        onChange={(index) => {
          if (index === -1) {
            setDropDownShow(false);
            isSelecting.current = false;
          }
        }}
      >
        <BottomSheetView style={styles.sheetContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.heading}>
              {headingText}
            </Text>

            <Pressable
              style={styles.closeButton}
              onPress={closeSheet}
              accessibilityRole="button"
              accessibilityLabel="Close bottom sheet"
            >
              <X size={24} color="#000000" strokeWidth={2.2} />
            </Pressable>
          </View>

          {/* Title Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Counter Title</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter counter title"
              placeholderTextColor="#9CA3AF"
              value={title}
              onChangeText={setTitle}
              autoCapitalize="sentences"
              returnKeyType="next"
            />
          </View>

          {/* Count Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Initial Count</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter count"
              placeholderTextColor="#9CA3AF"
              value={count}
              onChangeText={(value) =>
                setCount(value.replace(/[^0-9]/g, ""))
              }
              keyboardType="number-pad"
              maxLength={10}
            />
          </View>

          

          {/* Submit Button */}
          <Pressable
            style={[
              styles.submitButton,
              !title.trim() && styles.disabledButton,
            ]}
            onPress={handleSave}
            accessibilityRole="button"
          >
            <Text style={styles.submitButtonText}>
             {editingId != null ? "Update" : "Add"}
            </Text>
          </Pressable>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetContent: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 20,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  heading: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  closeButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 21,
    backgroundColor: "#F3F4F6",
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 9,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },

  submitButton: {
    height: 52,
    backgroundColor: "#299E44",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.7,
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
