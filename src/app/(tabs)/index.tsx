// import { router } from "expo-router";
// import { ChevronRight } from "lucide-react-native";
// import {
//   Dimensions,
//   Pressable,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import { menu, menuIcons } from "../../constants/menu";
// import quran from "../../constants/quran.json";
// import MenuButton from "../../components/common/menuButton";
// import ReminderCard from "../../components/common/remainderCard";
// import { useEffect, useRef } from "react";
// // import { preloadInterstitial, showInterstitial } from "../components/ads/InterstitialAdManager";

// const SCREEN_WIDTH = Dimensions.get("window").width;
// const CARD_WIDTH = (SCREEN_WIDTH - 32 - 12) / 2;

// const daysANDnumber = [
//   {
//     id: 1,
//     day: "monday",
//     surah: [36, 67, 56],
//   },
//   {
//     id: 2,
//     day: "tuesday",
//     surah: [36, 67, 56],
//   },
//   {
//     id: 3,
//     day: "wednesday",
//     surah: [36, 67, 56],
//   },
//   {
//     id: 4,
//     day: "thursday",
//     surah: [36, 67, 56],
//   },
//   {
//     id: 5,
//     day: "friday",
//     surah: [18, 55, 36, 67, 56],
//   },
//   { id: 6, day: "saturday", surah: [36, 67, 56] },
//   {
//     id: 7,
//     day: "sunday",
//     surah: [36, 67, 56],
//   },
// ];

// const surahColors: Record<string, [string, string]> = {
//   "36": ["#4b5563", "#1f2937"],
//   "55": ["#4c3b18", "#1a1a1a"],
//   "67": ["#374151", "#111827"],
//   "18": ["#3f3f46", "#18181b"],
// };

// export default function Index() {
//   // Get all Surahs from the local Quran JSON.
//   const allSurahs = quran.data.surahs;

//   // Compare the configured Surah numbers with Quran JSON data.
//   // This preserves the order configured for each day.
//   const getDaySurahs = (surahNumbers: number[]) => {
//     return surahNumbers
//       .map((number) => allSurahs.find((surah: any) => surah.number === number))
//       .filter(Boolean);
//   };

//   const today = new Date()
//     .toLocaleDateString("en-US", { weekday: "long" })
//     .toLowerCase();

//   const todayData = daysANDnumber.find((item) => item.day === today);

//   const todaySurahs = getDaySurahs(todayData?.surah ?? []);


//     /// ads
    
//       // const hasShownAd = useRef(false);
    
//       // useEffect(() => {
//       //   // Preload the next interstitial ad.
//       //   preloadInterstitial();
    
//       //   // Show the ad once when this screen opens, if it's ready.
//       //   if (!hasShownAd.current) {
//       //     hasShownAd.current = true;
//       //     showInterstitial();
//       //   }
    
//       //   return () => {
//       //     hasShownAd.current = false;
//       //   };
//       // }, []);

//   return (
//   <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
//     <StatusBar barStyle="dark-content" />

//     {/* Main Scrollable Content */}
//     <ScrollView
//       style={styles.scrollView}
//       showsVerticalScrollIndicator={false}
//       contentContainerStyle={styles.scrollContent}
//     >
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.greeting}>Assalamu Alaikum</Text>
//         <Text style={styles.appTitle}>Quthubiya Manzil</Text>
//       </View>

//       {/* Daily Reminder */}
//       <Text style={styles.sectionTitle}>
//         {today.charAt(0).toUpperCase() + today.slice(1)} Reminder
//       </Text>

//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.remindersRow}
//         snapToInterval={CARD_WIDTH + 12}
//         decelerationRate="fast"
//       >
//         {todaySurahs.map((surah: any) => (
//           <ReminderCard
//             key={surah.number}
//             id={surah.number}
//             width={CARD_WIDTH}
//             title={`Surah ${surah.englishName}`}
//             surahNum={String(surah.number)}
//             arabicText={surah.name}
//             reciter={surah.revelationType}
//             colors={
//               surahColors[String(surah.number)] ?? ["#374151", "#111827"]
//             }
//           />
//         ))}
//       </ScrollView>

//       {/* Categories Header */}
//       <View style={styles.categoriesHeader}>
//         <Text style={styles.categoriesTitle}>Categories</Text>

//         <Pressable
//           style={styles.seeMore}
//           onPress={() => router.push("/(tabs)/search")}
//         >
//           <Text>See More</Text>
//           <ChevronRight width={20} />
//         </Pressable>
//       </View>

//       {/* Grid Menu */}
//       <View style={styles.gridContainer}>
//         {menu.slice(0, 8).map((v) => (
//           <MenuButton key={v.id} icon={menuIcons[v.icon]} label={v.label} />
//         ))}
//       </View>
//     </ScrollView>

//   </SafeAreaView>
// );

// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },

//   scrollView: {
//     flex: 1,
//   },

//   scrollContent: {
//     padding: 20,
//     paddingTop: 20,
//     paddingBottom: 20,
//   },

//   header: {
//     marginBottom: 16,
//   },

//   greeting: {
//     color: "#6B7280",
//     fontSize: 14,
//     fontWeight: "500",
//   },

//   appTitle: {
//     color: "#000000",
//     fontSize: 30,
//     fontWeight: "bold",
//   },

//   sectionTitle: {
//     color: "#000000",
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 16,
//   },

//   remindersRow: {
//     flexDirection: "row",
//     marginBottom: 32,
//     gap: 12,
//   },

//   categoriesHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 16,
//     marginTop: 8,
//   },

//   categoriesTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   seeMore: {
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   gridContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },


// });


import { router } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { menu, menuIcons } from "@/constants/menu";
import quran from "@/constants/quran.json";
import MenuButton from "@/components/common/menuButton";
import ReminderCard from "@/components/common/remainderCard";
import { useCallback,  useRef, useState,  } from "react";
import SearchBar from "@/components/common/searchBar";
import Ionicons from "@expo/vector-icons/build/Ionicons";
// import { preloadInterstitial, showInterstitial } from "../components/ads/InterstitialAdManager";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = (SCREEN_WIDTH - 32 - 12) / 2;


const surahColors: Record<string, [string, string]> = {
  "36": ["#4b5563", "#1f2937"],
  "55": ["#4c3b18", "#1a1a1a"],
  "67": ["#374151", "#111827"],
  "18": ["#3f3f46", "#18181b"],
};

export default function Index() {
  // Get all Surahs from the local Quran JSON.
  const allSurahs = quran.data.surahs;
  const [search, setSearch] = useState("");

  const filteredMenu = menu.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase().trim()),
  );

  const handleSearchChange = useCallback((text: string) => {
    setSearch(text);
  }, []);

  const handleNativeSearchChange = useCallback((event: any) => {
    setSearch(event.nativeEvent.text);
  }, []);





    /// ads
    
      // const hasShownAd = useRef(false);
    
      // useEffect(() => {
      //   // Preload the next interstitial ad.
      //   preloadInterstitial();
    
      //   // Show the ad once when this screen opens, if it's ready.
      //   if (!hasShownAd.current) {
      //     hasShownAd.current = true;
      //     showInterstitial();
      //   }
    
      //   return () => {
      //     hasShownAd.current = false;
      //   };
      // }, []);

  return (
  <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
    <StatusBar barStyle="dark-content" />

    {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Assalamu Alaikum</Text>
        <Text style={styles.appTitle}>Quthubiya Manzil</Text>
      </View>


    {/* Main Scrollable Content */}

         <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color="#737373"
            style={styles.searchIcon}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search categories"
            placeholderTextColor="#999"
            value={search}
            onChangeText={handleSearchChange}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color="#999"
              style={styles.clearIcon}
              onPress={() => setSearch("")}
            />
          )}
        </View>
 
{/*       
     <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.gridContainer}>
          {filteredMenu.map((item) => (
            <MenuButton
              key={item.id}
              icon={menuIcons[item.icon]}
              label={item.label}
            />
          ))}
        </View>

        {filteredMenu.length === 0 && (
          <Text style={styles.emptyText}>No categories found</Text>
        )}
      </ScrollView> */}

    {/* <ScrollView
  style={{ flex: 1 }}
  contentContainerStyle={styles.scrollContent}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  keyboardDismissMode="on-drag"
  decelerationRate="fast"
  scrollEventThrottle={16}
  bounces={true}
  overScrollMode="never"
>
  <View style={styles.gridContainer}>
    {filteredMenu.map((item) => (
      <MenuButton
        key={item.id}
        icon={menuIcons[item.icon]}
        label={item.label}
      />
    ))}
  </View>

  {filteredMenu.length === 0 && (
    <Text style={styles.emptyText}>No categories found</Text>
  )}
</ScrollView> */}

<FlatList
  key="menu-grid"
  data={filteredMenu}
  keyExtractor={(item) => item.id.toString()}
  numColumns={4}
  renderItem={({ item }) => (
    <MenuButton
      icon={menuIcons[item.icon]}
      label={item.label}
    />
  )}
  contentContainerStyle={styles.scrollContent}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  keyboardDismissMode="on-drag"
  decelerationRate="fast"
  initialNumToRender={12}
  maxToRenderPerBatch={12}
  windowSize={7}
  removeClippedSubviews={false}
  ListEmptyComponent={
    <Text style={styles.emptyText}>No categories found</Text>
  }
/>



  </SafeAreaView>
);

}
const styles = StyleSheet.create({

  container: {
  flex: 1,
  backgroundColor: "#FFFFFF",
},

scrollContent: {
  paddingHorizontal: 8,
  paddingTop: 12,
  paddingBottom: 80,
},

columnWrapper: {
  justifyContent: "flex-start",
  gap: 12,
  marginBottom: 14,
},

menuItem: {
  flex: 1,
},

scrollView: {
  flex: 1,
},


gridContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "flex-start",
  columnGap: 12,
  rowGap: 14,
},




  header: {
    marginTop: 16,
    marginBottom: 16,
    marginHorizontal: 19,
  },

  greeting: {
    color: "#000000",
    fontSize: 14,
    fontWeight: "500",
  },

  appTitle: {
    color: "#000000",
    fontSize: 30,
    fontWeight: "bold",
  },

  sectionTitle: {
    color: "#000000",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },

  remindersRow: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 12,
  },

  categoriesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 8,
  },

  categoriesTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  seeMore: {
    flexDirection: "row",
    alignItems: "center",
  },



  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    height: 44,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#171717",
    paddingVertical: 0,
  },

  clearIcon: {
    marginLeft: 8,
  },


  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
    color: "#737373",
  },


});