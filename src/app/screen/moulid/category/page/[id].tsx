import PdfViewer from "@/components/common/PdfViewer";
import moulidData from "@/constants/moulidh.json";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function MoulidhDetails() {
  const { id, category } = useLocalSearchParams<{
    category?: string;
    id: string;
  }>();

  const itemId = Number(id);
  const categoryId = Number(category);

  // If category exists, search its sub_list_items.
  // Otherwise, search the main list_items directly.
  const selectedItem = category
    ? moulidData.list_items
        .find((item) => item.id === categoryId)
        ?.sub_list_items?.find((item) => item.id === itemId)
    : moulidData.list_items.find((item) => item.id === itemId);

  if (!selectedItem?.pdf_url) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>PDF not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <PdfViewer uri={selectedItem.pdf_url} />
    </View>
  );
}
