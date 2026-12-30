// import AppBar from "@/components/common/AppBar";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useState } from "react";
// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import { HCalendar } from "react-native-hijiri-calendar";
// import { SafeAreaView } from "react-native-safe-area-context";

// type SelectedDate = {
//   hijri: string;
//   gregorian: string;
//   events: string[];
// };


// const HIJRI_MONTHS = [
//   "Muharram",
//   "Safar",
//   "Rabi al-Awwal",
//   "Rabi al-Thani",
//   "Jumada al-Ula",
//   "Jumada al-Akhirah",
//   "Rajab",
//   "Sha'ban",
//   "Ramadan",
//   "Shawwal",
//   "Dhu al-Qi'dah",
//   "Dhu al-Hijjah",
// ];

// // Commonly observed Islamic dates.
// // Some observances differ between Muslim communities.
// const ISLAMIC_EVENTS: Record<string, string[]> = {
//   "1/1": ["Islamic New Year"],
//   "10/1": ["Day of Ashura"],
//   "12/3": ["Mawlid an-Nabi (commonly observed)"],
//   "27/7": ["Isra and Mi'raj (commonly observed)"],
//   "15/8": ["Mid-Sha'ban (where observed)"],
//   "1/10": ["Eid al-Fitr"],
//   "9/12": ["Day of Arafah"],
//   "10/12": ["Eid al-Adha"],
// };

// function getIslamicEvents(day: number, month: number): string[] {
//   const events = [...(ISLAMIC_EVENTS[`${day}/${month}`] ?? [])];

//   if (month === 9) {
//     if (day === 1) {
//       events.push("Beginning of Ramadan");
//     } else {
//       events.push("Ramadan");
//     }

//     if (day === 27) {
//       events.push("Laylat al-Qadr (commonly observed)");
//     }
//   }

//   if (month === 10 && day >= 2 && day <= 7) {
//     events.push("Six voluntary fasts of Shawwal");
//   }

//   return events;
// }

// /**
//  * Finds the Gregorian date matching the selected Hijri date.
//  * Uses the Umm al-Qura calendar supported by Intl.
//  */
// function getGregorianDate(
//   hijriDay: number,
//   hijriMonth: number,
//   hijriYear: number,
// ): Date | null {
//   try {
//     const formatter = new Intl.DateTimeFormat(
//       "en-u-ca-islamic-umalqura-nu-latn",
//       {
//         day: "numeric",
//         month: "numeric",
//         year: "numeric",
//         timeZone: "UTC",
//       },
//     );

//     // Approximate Gregorian year corresponding to the Hijri year.
//     const approximateYear = Math.floor(hijriYear * 0.970224 + 621.5774);

//     // Search nearby Gregorian years to find the exact date.
//     const start = Date.UTC(approximateYear - 1, 0, 1);
//     const end = Date.UTC(approximateYear + 2, 0, 1);

//     for (let timestamp = start; timestamp < end; timestamp += 86400000) {
//       const date = new Date(timestamp);

//       const parts = formatter.formatToParts(date);

//       const values: Record<string, number> = {};

//       for (const part of parts) {
//         if (
//           part.type === "day" ||
//           part.type === "month" ||
//           part.type === "year"
//         ) {
//           values[part.type] = Number(part.value);
//         }
//       }

//       if (
//         values.day === hijriDay &&
//         values.month === hijriMonth &&
//         values.year === hijriYear
//       ) {
//         return date;
//       }
//     }

//     return null;
//   } catch (error) {
//     console.warn("Hijri date conversion failed:", error);
//     return null;
//   }
// }

// function formatGregorianDate(date: Date | null): string {
//   if (!date) {
//     return "Gregorian date unavailable on this device";
//   }

//   return new Intl.DateTimeFormat("en-GB", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "UTC",
//   }).format(date);
// }

// export default function CalendarScreen() {
//   const [selectedDate, setSelectedDate] = useState<SelectedDate | null>(null);



//   const handleDaySelect = (day: string) => {
//   const parts = day.split("/");

//   if (parts.length !== 3) {
//     console.warn("Invalid Hijri date:", day);
//     return;
//   }

//   const hijriDay = Number(parts[0]);
//   const hijriMonth = Number(parts[1]);
//   const hijriYear = Number(parts[2]);

//   if (
//     !Number.isInteger(hijriDay) ||
//     !Number.isInteger(hijriMonth) ||
//     !Number.isInteger(hijriYear) ||
//     hijriDay < 1 ||
//     hijriDay > 30 ||
//     hijriMonth < 1 ||
//     hijriMonth > 12 ||
//     hijriYear < 1
//   ) {
//     console.warn("Invalid Hijri date values:", day);
//     return;
//   }

//   const gregorianDate = getGregorianDate(
//     hijriDay,
//     hijriMonth,
//     hijriYear
//   );

//   setSelectedDate({
//     hijri: `${hijriDay} ${HIJRI_MONTHS[hijriMonth - 1]} ${hijriYear} AH`,
//     gregorian: formatGregorianDate(gregorianDate),
//     events: getIslamicEvents(hijriDay, hijriMonth),
//   });
// };

//   return (
//     <SafeAreaView style={styles.container}>
//       <AppBar title="Islamic Calendar" />
//       <ScrollView
//         contentContainerStyle={styles.content}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.header}>
//           <MaterialCommunityIcons
//             name="calendar-month"
//             size={30}
//             color="#176B52"
//           />

//           <View style={styles.headerText}>
//             <Text style={styles.title}>Islamic Calendar</Text>
//             <Text style={styles.subtitle}>Hijri dates and Islamic events</Text>
//           </View>
//         </View>

//         {/* <View style={styles.calendarCard}>
//           <HCalendar
//             calendarType="hijiri"
//             onDaySelect={(day) => {
//               handleDaySelect(day);
//             }}
//             containerStyle={styles.calendar}
//             selectedDates={
//               selectedDate
//                 ? [
//                     {
//                       from: (() => {
//                         const [day, month, year] =
//                           selectedDate.hijri.replace(" AH", "").split(" ")
//                             .length === 3
//                             ? selectedDate.hijri.replace(" AH", "").split(" ")
//                             : [];

//                         const monthNumber = HIJRI_MONTHS.indexOf(month) + 1;

//                         return `${year}/${monthNumber}/${day}`;
//                       })(),
//                       to: (() => {
//                         const [day, month, year] = selectedDate.hijri
//                           .replace(" AH", "")
//                           .split(" ");

//                         const monthNumber = HIJRI_MONTHS.indexOf(month) + 1;

//                         return `${year}/${monthNumber}/${day}`;
//                       })(),
//                       style: {
//                         borderColor: "#176B52",
//                       },
//                     },
//                   ]
//                 : []
//             }
//           />
//         </View> */}

//         <View style={styles.calendarCard}>
//   <HCalendar
//     calendarType="hijiri"
//     onDaySelect={(day) => {
//       handleDaySelect(day);
//     }}
//     containerStyle={styles.calendar}
//   />
// </View>

//         {selectedDate ? (
//           <View style={styles.detailsCard}>
//             <View style={styles.detailsHeader}>
//               <MaterialCommunityIcons
//                 name="calendar-check"
//                 size={24}
//                 color="#176B52"
//               />

//               <Text style={styles.detailsTitle}>Selected Date</Text>
//             </View>

//             <Text style={styles.hijriDate}>{selectedDate.hijri}</Text>

//             <View style={styles.divider} />

//             <Text style={styles.label}>Gregorian Date</Text>
//             <Text style={styles.gregorianDate}>{selectedDate.gregorian}</Text>

//             <View style={styles.divider} />

//             <Text style={styles.label}>Islamic Events</Text>

//             {selectedDate.events.length > 0 ? (
//               selectedDate.events.map((event, index) => (
//                 <View key={`${event}-${index}`} style={styles.eventRow}>
//                   <MaterialCommunityIcons
//                     name="star-four-points"
//                     size={18}
//                     color="#176B52"
//                   />

//                   <Text style={styles.eventText}>{event}</Text>
//                 </View>
//               ))
//             ) : (
//               <Text style={styles.noEvent}>
//                 No special Islamic event listed for this date.
//               </Text>
//             )}
//           </View>
//         ) : (
//           <View style={styles.hintCard}>
//             <MaterialCommunityIcons
//               name="gesture-tap"
//               size={26}
//               color="#176B52"
//             />

//             <Text style={styles.hintText}>
//               Tap any Hijri date to see its Gregorian date and Islamic events.
//             </Text>
//           </View>
//         )}

//         <Text style={styles.note}>
//           Islamic event dates are based on common Hijri calendar conventions.
//           Some observances may differ between communities.
//         </Text>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F7F8F6",
//   },

//   content: {
//     padding: 16,
//     paddingBottom: 32,
//   },

//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//     gap: 12,
//   },

//   headerText: {
//     flex: 1,
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: "700",
//     color: "#183D30",
//   },

//   subtitle: {
//     fontSize: 14,
//     color: "#727A75",
//     marginTop: 4,
//   },

//   calendarCard: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 20,
//     padding: 8,
//     elevation: 2,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },

//   calendar: {
//     width: "100%",
//   },

//   detailsCard: {
//     marginTop: 20,
//     padding: 20,
//     borderRadius: 20,
//     backgroundColor: "#FFFFFF",
//     elevation: 2,
//     shadowColor: "#000",
//     shadowOpacity: 0.04,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//   },

//   detailsHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 10,
//     marginBottom: 16,
//   },

//   detailsTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#183D30",
//   },

//   hijriDate: {
//     fontSize: 22,
//     fontWeight: "700",
//     color: "#176B52",
//   },

//   divider: {
//     height: 1,
//     backgroundColor: "#E8ECE9",
//     marginVertical: 16,
//   },

//   label: {
//     fontSize: 13,
//     color: "#747C77",
//     marginBottom: 6,
//   },

//   gregorianDate: {
//     fontSize: 17,
//     fontWeight: "600",
//     color: "#252925",
//   },

//   eventRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 10,
//     marginTop: 12,
//   },

//   eventText: {
//     flex: 1,
//     fontSize: 15,
//     lineHeight: 22,
//     color: "#263B30",
//   },

//   noEvent: {
//     fontSize: 14,
//     lineHeight: 21,
//     color: "#747C77",
//   },

//   hintCard: {
//     marginTop: 20,
//     padding: 20,
//     borderRadius: 16,
//     backgroundColor: "#EAF3EE",
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//   },

//   hintText: {
//     flex: 1,
//     fontSize: 14,
//     lineHeight: 21,
//     color: "#285640",
//   },

//   note: {
//     marginTop: 16,
//     fontSize: 12,
//     lineHeight: 18,
//     color: "#858B87",
//     textAlign: "center",
//   },
// });



import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  HilalCalendar,
  type SelectedDate,
} from "react-native-hilal";

import * as Location from "expo-location";

import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes,
} from "adhan";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from "@/components/common/AppBar";

const GREEN = "#299E44";
const LIGHT_GREEN = "#EAF6EC";

// Start with 0. Change only after confirming local moon-sighting dates.
const HIJRI_ADJUSTMENT = 0;

const ISLAMIC_EVENTS: Record<string, string> = {
  "1-1": "رأس السنة الهجرية",
  "1-10": "يوم عاشوراء",
  "3-12": "المولد النبوي الشريف",
  "7-27": "ليلة الإسراء والمعراج",
  "8-15": "ليلة النصف من شعبان",
  "9-1": "بداية شهر رمضان",
  "9-27": "ليلة القدر - تاريخ تقريبي",
  "10-1": "عيد الفطر",
  "12-8": "يوم التروية",
  "12-9": "يوم عرفة",
  "12-10": "عيد الأضحى",
};

type PrayerItem = {
  name: string;
  time: string;
};

function getEvent(date: SelectedDate | undefined) {
  if (!date) return undefined;

  const { month, day } = date.hijri;
  return ISLAMIC_EVENTS[`${month}-${day}`];
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("ar-SA", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] =
    useState<any>();

  const [prayerList, setPrayerList] =
    useState<PrayerItem[]>([]);

  const [loadingPrayer, setLoadingPrayer] = useState(false);

  const [locationName, setLocationName] =
    useState("الموقع غير محدد");

  const [locationError, setLocationError] =
    useState("");

  const event = getEvent(selectedDate);

  useEffect(() => {
    if (!selectedDate) return;

    let mounted = true;

    async function loadPrayerTimes() {
      try {
        setLoadingPrayer(true);
        setLocationError("");

        const permission =
          await Location.requestForegroundPermissionsAsync();

        if (permission.status !== "granted") {
          throw new Error("يرجى السماح بالوصول إلى الموقع");
        }

        const location =
          await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });

        if (!mounted) return;

        const latitude = location.coords.latitude;
        const longitude = location.coords.longitude;

        const params = CalculationMethod.Karachi();
        params.madhab = Madhab.Shafi;

        const prayerTimes = new PrayerTimes(
          new Coordinates(latitude, longitude),
          selectedDate.gregorian,
          params
        );

        const items: PrayerItem[] = [
          {
            name: "الفجر",
            time: formatTime(prayerTimes.fajr),
          },
          {
            name: "الشروق",
            time: formatTime(prayerTimes.sunrise),
          },
          {
            name: "الظهر",
            time: formatTime(prayerTimes.dhuhr),
          },
          {
            name: "العصر",
            time: formatTime(prayerTimes.asr),
          },
          {
            name: "المغرب",
            time: formatTime(prayerTimes.maghrib),
          },
          {
            name: "العشاء",
            time: formatTime(prayerTimes.isha),
          },
        ];

        if (mounted) {
          setPrayerList(items);
          setLocationName(
            `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`
          );
        }
      } catch (error) {
        if (mounted) {
          setPrayerList([]);
          setLocationError(
            error instanceof Error
              ? error.message
              : "تعذر تحميل مواقيت الصلاة"
          );
        }
      } finally {
        if (mounted) {
          setLoadingPrayer(false);
        }
      }
    }

    loadPrayerTimes();

    return () => {
      mounted = false;
    };
  }, [selectedDate?.gregorian.getTime()]);

  const goToToday = () => {
    const today = new Date();

    // Hilal will return the correct selected Hijri/Gregorian pair.
    setSelectedDate(undefined);
    setTodayKey((previous) => previous + 1);
  };

  const [todayKey, setTodayKey] = useState(0);

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="dark-content"
      />
            <SafeAreaView
        edges={["top", "left", "right"]}
      />

     <AppBar title="Islamic Calendar" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>☪</Text>

          <Text style={styles.headerTitle}>
            التقويم الهجري
          </Text>

          <Text style={styles.headerSubtitle}>
            التقويم الإسلامي
          </Text>

          <TouchableOpacity
            style={styles.todayButton}
            onPress={goToToday}
          >
            <Text style={styles.todayButtonText}>
              اليوم
            </Text>
          </TouchableOpacity>
        </View>

        {/* Calendar */}
        <View style={styles.calendarCard}>
          <Text style={styles.cardTitle}>
            التقويم
          </Text>

          <HilalCalendar
            key={todayKey}
            calendar="hijri"
            locale="ar"
            digits="arabic"
            direction="rtl"
            firstDayOfWeek={0}
            weekdayFormat="short"
            hijriAdjustment={HIJRI_ADJUSTMENT}
            showCalendarToggle={true}
            showSecondaryDate={true}
            showMonthYearPicker={true}
            defaultValue={new Date()}
            onChange={(date) => {
              setSelectedDate(date);
            }}
            theme={{
              background: "#FFFFFF",
              text: "#1D3421",
              textSecondary: "#829084",
              primary: GREEN,
              onPrimary: "#FFFFFF",
              today: GREEN,
              disabled: "#D5DDD6",
              border: "#E3EDE4",
              radius: 12,
            }}
            styles={{
              title: {
                fontSize: 20,
                fontWeight: "bold",
              },
              weekdayText: {
                fontSize: 12,
                fontWeight: "bold",
              },
              day: {
                minHeight: 48,
              },
              selectedDay: {
                borderRadius: 12,
              },
            }}
          />
        </View>

        {/* Selected Date */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            التاريخ المحدد
          </Text>

          {selectedDate ? (
            <>
              <View style={styles.dateBox}>
                <Text style={styles.dateLabel}>
                  التاريخ الهجري
                </Text>

                <Text style={styles.hijriDate}>
                  {selectedDate.formatted.hijri}
                </Text>
              </View>

              <View style={styles.dateBox}>
                <Text style={styles.dateLabel}>
                  التاريخ الميلادي
                </Text>

                <Text style={styles.gregorianDate}>
                  {selectedDate.formatted.gregorian}
                </Text>
              </View>
            </>
          ) : (
            <Text style={styles.emptyText}>
              اختر تاريخاً من التقويم
            </Text>
          )}
        </View>

        {/* Islamic Event */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            المناسبات الإسلامية
          </Text>

          {event ? (
            <View style={styles.eventBox}>
              <Text style={styles.eventIcon}>🌙</Text>

              <Text style={styles.eventName}>
                {event}
              </Text>
            </View>
          ) : (
            <Text style={styles.emptyText}>
              لا توجد مناسبة مسجلة لهذا اليوم
            </Text>
          )}

          <Text style={styles.note}>
            قد تختلف المناسبات الدينية حسب رؤية الهلال
          </Text>
        </View>

        {/* Prayer Times */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            مواقيت الصلاة
          </Text>

          <Text style={styles.location}>
            الموقع: {locationName}
          </Text>

          {loadingPrayer ? (
            <ActivityIndicator
              color={GREEN}
              size="large"
              style={{ margin: 20 }}
            />
          ) : prayerList.length > 0 ? (
            prayerList.map((prayer) => (
              <View
                key={prayer.name}
                style={styles.prayerRow}
              >
                <Text style={styles.prayerName}>
                  {prayer.name}
                </Text>

                <Text style={styles.prayerTime}>
                  {prayer.time}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>
              {locationError || "تعذر تحميل مواقيت الصلاة"}
            </Text>
          )}

          <Text style={styles.note}>
            طريقة الحساب: رابطة العالم الإسلامي - كراتشي
          </Text>
        </View>

        <Text style={styles.footer}>
          التقويم الإسلامي
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F7F4",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: GREEN,
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
    marginBottom: 18,
  },
  headerIcon: {
    fontSize: 36,
    color: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 8,
    writingDirection: "rtl",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#E4F5E7",
    marginTop: 6,
  },
  todayButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 30,
    marginTop: 18,
  },
  todayButtonText: {
    color: GREEN,
    fontSize: 14,
    fontWeight: "bold",
  },
  calendarCard: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 2,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 1,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#193B22",
    textAlign: "right",
    marginBottom: 16,
    writingDirection: "rtl",
  },
  dateBox: {
    backgroundColor: LIGHT_GREEN,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  dateLabel: {
    color: "#7A887C",
    fontSize: 13,
    textAlign: "right",
    writingDirection: "rtl",
  },
  hijriDate: {
    color: GREEN,
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 7,
    writingDirection: "rtl",
  },
  gregorianDate: {
    color: "#293B2D",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "right",
    marginTop: 7,
    writingDirection: "rtl",
  },
  eventBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: LIGHT_GREEN,
    padding: 15,
    borderRadius: 12,
    gap: 12,
  },
  eventIcon: {
    fontSize: 25,
  },
  eventName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    color: GREEN,
    textAlign: "right",
    writingDirection: "rtl",
  },
  prayerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1EE",
  },
  prayerName: {
    fontSize: 16,
    color: "#26382A",
    writingDirection: "rtl",
  },
  prayerTime: {
    fontSize: 16,
    fontWeight: "bold",
    color: GREEN,
  },
  location: {
    color: "#89928A",
    fontSize: 12,
    textAlign: "right",
    marginBottom: 10,
  },
  note: {
    fontSize: 11,
    color: "#939B94",
    marginTop: 14,
    textAlign: "right",
    writingDirection: "rtl",
  },
  emptyText: {
    fontSize: 13,
    color: "#8B958C",
    textAlign: "center",
    paddingVertical: 15,
    writingDirection: "rtl",
  },
  footer: {
    color: "#9AA49B",
    fontSize: 12,
    textAlign: "center",
    marginTop: 10,
  },
});
