import PdfViewer from "@/components/common/PdfViewer";
import qaseedhaData from "@/constants/qaseedha.json";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const data: any = qaseedhaData;

export default function QaseedhaDetails() {
  const { id, category } = useLocalSearchParams<{
    id: string;
    category?: string;
  }>();

  const itemId = Number(id);
  const categoryId = Number(category);

  // Find selected item from category sublist or main list
  const selectedItem = category
    ? data.list_items
        .find((item: any) => item.id === categoryId)
        ?.sub_list_items?.find((item: any) => item.id === itemId)
    : data.list_items.find((item: any) => item.id === itemId);

  if (!selectedItem) {
    return (
      <View style={styles.center}>
        <Text>Content not found</Text>
      </View>
    );
  }

  // PDF content
  if (selectedItem.pdf_url) {
    return (
      <View style={{ flex: 1 }}>
        <PdfViewer uri={selectedItem.pdf_url} />
      </View>
    );
  }

  // Text content: usb_text or sub_text
  const textContent = selectedItem.usb_text ?? selectedItem.sub_text;

  if (!textContent) {
    return (
      <View style={styles.center}>
        <Text>No content available</Text>
      </View>
    );
  }

  // Render Malayalam or Arabic text arrays
  const renderTextArray = (items: any[], prefix: string) => {
    return items.map((item, index) => {
      if (typeof item === "string") {
        return (
          <Text key={`${prefix}-${index}`} style={styles.poemLine}>
            {item}
          </Text>
        );
      }

      if (Array.isArray(item)) {
        return (
          <View key={`${prefix}-${index}`} style={styles.verseGroup}>
            {renderTextArray(item, `${prefix}-${index}`)}
          </View>
        );
      }

      if (item && typeof item === "object") {
        return (
          <View key={`${prefix}-${index}`} style={styles.verseGroup}>
            {Object.entries(item).map(([key, value]) => (
              <Text key={key} style={styles.poemLine}>
                {String(value)}
              </Text>
            ))}
          </View>
        );
      }

      return null;
    });
  };

  // Render structured Arabic / Malayalam content
  const renderStructuredContent = (content: any) => {
    if (Array.isArray(content)) {
      return renderTextArray(content, "poem");
    }

    return (
      <>
        {content.title && <Text style={styles.title}>{content.title}</Text>}

        {content.subtitle && (
          <>
            {Array.isArray(content.subtitle) ? (
              renderTextArray(content.subtitle, "subtitle")
            ) : (
              <Text style={styles.subtitle}>{content.subtitle}</Text>
            )}
          </>
        )}

        {content.highlighted_section && (
          <View style={styles.highlightBox}>
            {renderTextArray(content.highlighted_section, "highlight")}
          </View>
        )}

        {content.verses && (
          <View style={styles.versesContainer}>
            {content.verses.map((verse: any, index: number) => (
              <View key={index} style={styles.verseGroup}>
                {verse.first_half && (
                  <Text style={styles.poemLine}>{verse.first_half}</Text>
                )}

                {verse.second_half && (
                  <Text style={styles.poemLine}>{verse.second_half}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {content.attribution && (
          <View style={styles.attribution}>
            {renderTextArray(content.attribution, "attribution")}
          </View>
        )}
      </>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {renderStructuredContent(textContent)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingBottom: 50,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAFA",
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    writingDirection: "rtl",
    marginBottom: 16,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 21,
    color: "#374151",
    textAlign: "center",
    writingDirection: "rtl",
    lineHeight: 40,
    marginBottom: 20,
  },
  highlightBox: {
    backgroundColor: "#F0FDF4",
    borderRadius: 14,
    padding: 16,
    marginVertical: 18,
    borderWidth: 1,
    borderColor: "#DCFCE7",
  },
  versesContainer: {
    marginTop: 12,
  },
  verseGroup: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  poemLine: {
    fontSize: 22,
    color: "#111827",
    textAlign: "center",
    writingDirection: "rtl",
    lineHeight: 43,
  },
  attribution: {
    marginTop: 25,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },
});
