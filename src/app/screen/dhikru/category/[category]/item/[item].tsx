
// import { useLocalSearchParams } from "expo-router";
// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useMemo } from "react";

// import dhikruData from "@/constants/dhikru.json";
// import AppBar from "@/components/common/AppBar";

// const getLabel = (item: any): string =>
//   item?.text ?? item?.title ?? item?.header?.title ?? "";

// const renderArabicBlock = (text: string, idx: number) => (
//   <View key={`ar-${idx}`} style={styles.arabicCard}>
//     <Text style={styles.arabicText}>{text}</Text>
//   </View>
// );

// const renderMalayalamBlock = (text: string, idx: number) => (
//   <View key={`ml-${idx}`} style={styles.malayalamCard}>
//     <Text style={styles.malayalamText}>{text}</Text>
//   </View>
// );

// const renderTable = (table: any, idx: number) => {
//   if (!table?.rows) return null;

//   return (
//     <View key={`tbl-${idx}`} style={styles.tableCard}>
//       {table.header && (
//         <Text style={styles.tableHeader}>{table.header}</Text>
//       )}

//       {table.rows.map((row: any, i: number) => (
//         <View key={i} style={styles.tableRow}>
//           <Text style={styles.tableCol}>{row.col_1}</Text>
//           <Text style={styles.tableCol}>{row.col_2}</Text>
//         </View>
//       ))}
//     </View>
//   );
// };

// export default function DetailScreen() {
//   const { category, item } = useLocalSearchParams<{
//     category: string;
//     item: string;
//   }>();
//   console.log(category, item, "lloooo");
  

//   // Find selected main category
//   const categoryItem: any = useMemo(
//     () =>
//       dhikruData.list_items.find(
//         (entry: any) => String(entry.id) === String(category)
//       ),
//     [category]
//   );

//   // Find selected subcategory
//   const selectedItem = useMemo(() => {
//     if (!categoryItem) return null;

//     if (!item || item === "-1") {
//       return categoryItem;
//     }

//     return categoryItem.sub_items?.find(
//       (entry: any) => String(entry.id) === String(item)
//     );
//   }, [categoryItem, item]);

//   // Content belongs to selected category or selected subcategory
//   const content = selectedItem?.content;

//   const title = getLabel(selectedItem) || getLabel(categoryItem);

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <AppBar title={title} showBack={true} />

//       <ScrollView
//         contentContainerStyle={styles.scroll}
//         showsVerticalScrollIndicator={false}
//       >
//         {!selectedItem && (
//           <Text style={styles.description}>
//             Content not found.
//           </Text>
//         )}

//         {selectedItem && !content && (
//           <Text style={styles.description}>
//             No content available.
//           </Text>
//         )}

//         {/* Header */}
//         {content?.header?.title && (
//           <Text style={styles.headerTitle}>
//             {content.header.title}
//           </Text>
//         )}

//         {content?.header?.sub_title && (
//           <Text style={styles.subTitle}>
//             {content.header.sub_title}
//           </Text>
//         )}

//         {content?.header?.arabic && (
//           <Text style={styles.headerArabic}>
//             {content.header.arabic}
//           </Text>
//         )}

//         {content?.header?.arabic_title && (
//           <Text style={styles.headerArabic}>
//             {content.header.arabic_title}
//           </Text>
//         )}

//         {content?.header?.arabic_text_1 && (
//           <Text style={styles.headerArabic}>
//             {content.header.arabic_text_1}
//           </Text>
//         )}

//         {/* Description */}
//         {content?.description && (
//           <Text style={styles.description}>
//             {content.description}
//           </Text>
//         )}

//         {content?.header_description && (
//           <Text style={styles.description}>
//             {content.header_description}
//           </Text>
//         )}

//         {content?.top_note && (
//           <Text style={styles.description}>
//             {content.top_note}
//           </Text>
//         )}

//         {/* Sections */}
//         {Array.isArray(content?.sections) &&
//           content.sections.map((section: any, i: number) => (
//             <View key={`sec-${i}`} style={styles.sectionCard}>
//               {section.title && (
//                 <Text style={styles.sectionTitle}>
//                   {section.title}
//                 </Text>
//               )}

//               {section.header && (
//                 <Text style={styles.sectionTitle}>
//                   {section.header}
//                 </Text>
//               )}

//               {section.description && (
//                 <Text style={styles.description}>
//                   {section.description}
//                 </Text>
//               )}

//               {section.note && (
//                 <Text style={styles.note}>{section.note}</Text>
//               )}

//               {section.instruction && (
//                 <Text style={styles.description}>
//                   {section.instruction}
//                 </Text>
//               )}

//               {section.arabic_text && (
//                 <View style={styles.arabicCard}>
//                   <Text style={styles.arabicText}>
//                     {section.arabic_text}
//                   </Text>
//                 </View>
//               )}

//               {section.arabic_block_1?.text &&
//                 renderArabicBlock(section.arabic_block_1.text, i)}

//               {section.arabic_block_2?.text &&
//                 renderArabicBlock(section.arabic_block_2.text, i + 1000)}

//               {Array.isArray(section.points) &&
//                 section.points.map((p: string, j: number) => (
//                   <Text key={`p-${i}-${j}`} style={styles.point}>
//                     • {p}
//                   </Text>
//                 ))}

//               {section.dua_instruction_1 && (
//                 <Text style={styles.description}>
//                   {section.dua_instruction_1}
//                 </Text>
//               )}

//               {section.dua_instruction_2 && (
//                 <Text style={styles.description}>
//                   {section.dua_instruction_2}
//                 </Text>
//               )}
//             </View>
//           ))}

//         {/* Arabic text blocks */}
//         {Array.isArray(content?.arabic_text_blocks) &&
//           content.arabic_text_blocks.map((b: any, i: number) =>
//             renderArabicBlock(b.text, i)
//           )}

//         {Array.isArray(content?.arabic_text_blocks_2) &&
//           content.arabic_text_blocks_2.map((b: any, i: number) => (
//             <View key={`arb2-${i}`}>
//               {b.number && (
//                 <Text style={styles.numberLabel}>{b.number}</Text>
//               )}
//               {renderArabicBlock(b.text, i + 2000)}
//             </View>
//           ))}

//         {Array.isArray(content?.arabic_text_blocks_3) &&
//           content.arabic_text_blocks_3.map((b: any, i: number) => (
//             <View key={`arb3-${i}`}>
//               {b.instruction && (
//                 <Text style={styles.description}>
//                   {b.instruction}
//                 </Text>
//               )}
//               {b.text && renderArabicBlock(b.text, i + 3000)}
//             </View>
//           ))}

//         {/* Malayalam */}
//         {typeof content?.malayalam_text === "string" &&
//           renderMalayalamBlock(content.malayalam_text, 0)}

//         {content?.malayalam_text &&
//           typeof content.malayalam_text === "object" && (
//             <View style={styles.malayalamCard}>
//               {content.malayalam_text.section_title && (
//                 <Text style={styles.sectionTitle}>
//                   {content.malayalam_text.section_title}
//                 </Text>
//               )}

//               {content.malayalam_text.description && (
//                 <Text style={styles.malayalamText}>
//                   {content.malayalam_text.description}
//                 </Text>
//               )}

//               {content.malayalam_text.instruction && (
//                 <Text style={styles.malayalamText}>
//                   {content.malayalam_text.instruction}
//                 </Text>
//               )}
//             </View>
//           )}

//         {content?.malayalam_text_1 &&
//           renderMalayalamBlock(content.malayalam_text_1, 1)}
//         {content?.malayalam_text_2 &&
//           renderMalayalamBlock(content.malayalam_text_2, 2)}
//         {content?.malayalam_text_3 &&
//           renderMalayalamBlock(content.malayalam_text_3, 3)}
//         {content?.malayalam_text_4 &&
//           renderMalayalamBlock(content.malayalam_text_4, 4)}
//         {content?.malayalam_text_5 &&
//           renderMalayalamBlock(content.malayalam_text_5, 5)}
//         {content?.malayalam_text_6 &&
//           renderMalayalamBlock(content.malayalam_text_6, 6)}
//         {content?.malayalam_text_7 &&
//           renderMalayalamBlock(content.malayalam_text_7, 7)}

//         {/* Tables */}
//         {content?.table && renderTable(content.table, 0)}
//         {content?.table_1 && renderTable(content.table_1, 1)}
//         {content?.table_2 && renderTable(content.table_2, 2)}
//         {content?.table_3 && renderTable(content.table_3, 3)}
//         {content?.table_4 && renderTable(content.table_4, 4)}
//         {content?.table_5 && renderTable(content.table_5, 5)}

//         {/* Footnotes */}
//         {content?.footnote && (
//           <Text style={styles.footnote}>{content.footnote}</Text>
//         )}

//         {content?.arabic_reference && (
//           <Text style={styles.footnote}>
//             {content.arabic_reference}
//           </Text>
//         )}

//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: "#FAFAFA" },
//   scroll: { padding: 20, paddingBottom: 40 },

//   headerTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#111827",
//     textAlign: "center",
//     marginBottom: 8,
//   },

//   subTitle: {
//     fontSize: 14,
//     color: "#6B7280",
//     textAlign: "center",
//     marginBottom: 12,
//   },

//   headerArabic: {
//     fontSize: 22,
//     color: "#111827",
//     textAlign: "right",
//     writingDirection: "rtl",
//     lineHeight: 34,
//     marginBottom: 12,
//   },

//   description: {
//     fontSize: 14,
//     color: "#374151",
//     lineHeight: 22,
//     marginBottom: 12,
//   },

//   note: {
//     fontSize: 13,
//     color: "#92400E",
//     fontStyle: "italic",
//     marginBottom: 10,
//   },

//   sectionCard: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 14,
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//   },

//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#166534",
//     marginBottom: 8,
//   },

//   arabicCard: {
//     backgroundColor: "#F0FDF4",
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 12,
//   },

//   arabicText: {
//     fontSize: 20,
//     color: "#111827",
//     textAlign: "right",
//     writingDirection: "rtl",
//     lineHeight: 32,
//   },

//   malayalamCard: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//   },

//   malayalamText: {
//     fontSize: 14,
//     color: "#374151",
//     lineHeight: 22,
//   },

//   point: {
//     fontSize: 14,
//     color: "#374151",
//     lineHeight: 22,
//     marginLeft: 6,
//   },

//   numberLabel: {
//     fontSize: 15,
//     fontWeight: "700",
//     color: "#166534",
//     marginBottom: 4,
//   },

//   tableCard: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//   },

//   tableHeader: {
//     fontSize: 15,
//     fontWeight: "700",
//     color: "#166534",
//     textAlign: "center",
//     marginBottom: 10,
//   },

//   tableRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 6,
//   },

//   tableCol: {
//     flex: 1,
//     fontSize: 16,
//     color: "#111827",
//     textAlign: "right",
//     writingDirection: "rtl",
//   },

//   footnote: {
//     fontSize: 12,
//     color: "#6B7280",
//     fontStyle: "italic",
//     marginTop: 10,
//   },
// });



import { useLocalSearchParams } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMemo } from "react";

import dhikruData from "@/constants/dhikru.json";
import AppBar from "@/components/common/AppBar";

type DataObject = {
  [key: string]: any;
};

const getParam = (value: string | string[] | undefined) => {
  return Array.isArray(value) ? value[0] : value;
};

const getLabel = (item: any): string => {
  return (
    item?.text ??
    item?.title ??
    item?.header?.title ??
    "Dhikru"
  );
};

const isArabic = (value: string) =>
  /[\u0600-\u06FF]/.test(value);

const ignoredKeys = [
  "id",
  "has_arrow",
  "search_keywords",
  "searh_keywords",
];

function renderValue(
  value: any,
  keyName = "",
  path = "root"
): React.ReactNode {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  // Text values
  if (typeof value === "string") {
    const arabic = isArabic(value);

    const headingKeys = [
      "title",
      "section_title",
      "sub_title",
      "section_header",
      "sub_header",
      "header",
    ];

    if (headingKeys.includes(keyName)) {
      return (
        <Text key={path} style={styles.sectionTitle}>
          {value}
        </Text>
      );
    }

    return (
      <View key={path} style={arabic ? styles.arabicCard : styles.textCard}>
        <Text
          style={arabic ? styles.arabicText : styles.normalText}
        >
          {value}
        </Text>
      </View>
    );
  }

  // Number values
  if (typeof value === "number") {
    return (
      <Text key={path} style={styles.normalText}>
        {String(value)}
      </Text>
    );
  }

  // Array values
  if (Array.isArray(value)) {
    return (
      <View key={path}>
        {value.map((item, index) =>
          renderValue(item, "", `${path}-${index}`)
        )}
      </View>
    );
  }

  // Object values
  if (typeof value === "object") {
    const entries = Object.entries(value).filter(
      ([key, child]) =>
        !ignoredKeys.includes(key) &&
        child !== null &&
        child !== undefined &&
        child !== ""
    );

    if (!entries.length) return null;

    return (
      <View key={path} style={styles.objectCard}>
        {entries.map(([key, child]) => {
          // Table rows
          if (key === "rows" && Array.isArray(child)) {
            return (
              <View key={`${path}-${key}`}>
                {child.map((row: any, index: number) => (
                  <View
                    key={`${path}-row-${index}`}
                    style={styles.tableRow}
                  >
                    {Object.entries(row).map(([column, cell]: any) => (
                      <Text
                        key={`${path}-${index}-${column}`}
                        style={styles.tableCol}
                      >
                        {String(cell ?? "")}
                      </Text>
                    ))}
                  </View>
                ))}
              </View>
            );
          }

          return renderValue(
            child,
            key,
            `${path}-${key}`
          );
        })}
      </View>
    );
  }

  return null;
}

export default function DetailScreen() {
  const params = useLocalSearchParams<{
    category?: string | string[];
    item?: string | string[];
  }>();

  const category = getParam(params.category);
  const item = getParam(params.item);

  // Find main category
  const categoryItem = useMemo(() => {
    return (dhikruData.list_items as DataObject[]).find(
      (entry) => String(entry.id) === String(category)
    );
  }, [category]);

  // Find selected subcategory
  const selectedItem = useMemo(() => {
    if (!categoryItem) return null;

    if (!item || item === "-1") {
      return categoryItem;
    }

    return categoryItem.sub_items?.find(
      (entry: DataObject) =>
        String(entry.id) === String(item)
    ) ?? null;
  }, [categoryItem, item]);

  // Collect every content field:
  // content, content_1, content_2, content_3...
  const contentEntries = useMemo(() => {
    if (!selectedItem) return [];

    return Object.entries(selectedItem)
      .filter(([key, value]) => {
        return (
          /^content(?:_\d+)?$/.test(key) &&
          value !== null &&
          typeof value === "object"
        );
      })
      .sort(([a], [b]) => {
        const getOrder = (key: string) => {
          if (key === "content") return 0;
          return Number(key.replace("content_", ""));
        };

        return getOrder(a) - getOrder(b);
      });
  }, [selectedItem]);

  const title = getLabel(selectedItem) || getLabel(categoryItem);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppBar title={title} showBack={true} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {!categoryItem && (
          <Text style={styles.message}>
            Category not found. Check the category ID.
          </Text>
        )}

        {categoryItem && !selectedItem && (
          <Text style={styles.message}>
            Item not found. Check the subcategory ID.
          </Text>
        )}

        {selectedItem && contentEntries.length === 0 && (
          <Text style={styles.message}>
            No content available for this item.
          </Text>
        )}

        {contentEntries.map(([key, value]) => (
          <View key={key}>
            {renderValue(value, "", key)}
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },

  scroll: {
    padding: 16,
    paddingBottom: 40,
  },

  message: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 30,
  },

  objectCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#166534",
    marginBottom: 10,
    marginTop: 8,
    lineHeight: 26,
  },

  arabicCard: {
    backgroundColor: "#F0FDF4",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },

  arabicText: {
    fontSize: 21,
    color: "#111827",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 38,
  },

  textCard: {
    marginBottom: 10,
  },

  normalText: {
    fontSize: 15,
    color: "#374151",
    lineHeight: 25,
  },

  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  tableCol: {
    flex: 1,
    fontSize: 17,
    color: "#111827",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 30,
  },
});
