import { router } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  PixelRatio,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type MenuButtonProps = {
  icon: ImageSourcePropType;
  label: string;
};

export default function MenuButton({ icon, label }: MenuButtonProps) {
  const LARGE_ICON_LABELS = [
    "Iman karyam",
    "Islam karyam",
    "Majlisunoor",
    "Nombu",
  ];

  const ICON_SIZE = PixelRatio.roundToNearestPixel(
    LARGE_ICON_LABELS.includes(label) ? 60 : 32,
  );

  const handlePress = () => {
    if (label === "Quran") {
      router.push("/screen/quran/surah/quran");
    } else if (label === "Asmaul Husna") {
      router.push("/screen/asmaulhusna/asmaulhusnAllah");
    } else if (label === "Asmaul Nabi") {
      router.push("/screen/asmaulhusna/asmaulNabiya");
    } else if (label === "Qibla Finder") {
      router.push("/screen/qibla/qibla");
    } else if (label === "Shahada") {
      router.push("/screen/shahada/shahada");
    } else if (label === "Counter") {
      router.push("/screen/counter/counter");
    } else if (label === "Prayer Time") {
      router.push("/screen/prayer/prayer");
    } else if (label === "Meelad Nabi") {
      router.push("/screen/meelad/meelads");
    } else if (label === "Niskaram") {
      router.push("/screen/niskaram/niskaram");
    } else if (label === "Iman karyam") {
      router.push("/screen/iman/iman");
    } else if (label === "Islam karyam") {
      router.push("/screen/islam/islam");
    } else if (label === "Majlisunoor") {
      router.push("/screen/majlisnoor/majlisnoor");
    } else if (label === "Calendar") {
      router.push("/screen/calendar/calendar");
    } else if (label === "Nombu") {
      router.push("/screen/nombu/nombu");
    } else if (label === "Swalath") {
      router.push("/screen/swalath/swalath");
    } else if (label === "Hajju & Umra") {
      router.push("/screen/umra");
    } else if (label === "Asmaul Badru") {
      router.push("/screen/asmaulhusna/asmaulbadru");
    } else if (label === "Dhikru") {
      router.push("/screen/dhikru");
    } else if (label === "Aurad") {
      router.push("/screen/auradhu");
    } else if (label === "Moulidh") {
      router.push("/screen/moulid/moulid");
    } else if (label === "Qaseedha") {
      router.push("/screen/qaseedha/qaseedha");
    }
  };

  return (
    <View style={styles.menuButtonWrapper}>
      <TouchableOpacity
        style={styles.menuButton}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <Image
          source={icon}
          style={{
            width: ICON_SIZE,
            height: ICON_SIZE,
            maxWidth: ICON_SIZE,
            maxHeight: ICON_SIZE,
          }}
          resizeMode="contain"
          fadeDuration={0}
          tintColor="#FFFFFF"
          accessible
          accessibilityLabel={label}
        />
      </TouchableOpacity>

      <Text style={styles.menuLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  menuButtonWrapper: {
    width: "25%",
    alignItems: "center",
    paddingHorizontal: 5,
    marginBottom: 24,
  },

  menuButton: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    overflow: "hidden",
  },

  menuLabel: {
    color: "#111827",
    fontSize: 10,
    fontWeight: "500",
    textAlign: "center",
  },
});
