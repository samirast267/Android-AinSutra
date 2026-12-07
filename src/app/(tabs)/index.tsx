import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ACTIONS = [
  {
    title: "Find Lawyers",
    sub: "Filter by category, district, pro-bono",
    icon: "search",
    path: "/lawyers",
  },
  {
    title: "Submit a Case",
    sub: "Describe your legal problem",
    icon: "document-text",
    path: "/case-form",
  },
  {
    title: "Community",
    sub: "Posts, comments, likes in real time",
    icon: "people",
    path: "/community",
  },
  {
    title: "Legal Tools",
    sub: "Datepicker, videos, map, GraphQL, rating",
    icon: "construct",
    path: "/tools",
  },
  {
    title: "Legal Assistant (AI)",
    sub: "Ask legal questions in Bangla or English",
    icon: "sparkles",
    path: "/assistant",
  },
  {
    title: "Reports (PDF)",
    sub: "Live lawyers report with subtotals",
    icon: "bar-chart",
    path: "/report",
  },
  {
    title: "AI Case Predictor",
    sub: "On-device ML, real-time category prediction",
    icon: "analytics",
    path: "/predict",
  },
  {
    title: "My Profile",
    sub: "Email, phone OTP, JWT",
    icon: "person-circle",
    path: "/profile",
  },
  {
    title: "Login / Register",
    sub: "Sign in to use all features",
    icon: "log-in",
    path: "/login",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={{
        padding: 16,
        paddingTop: insets.top + 16,
        paddingBottom: 140,
      }}
    >
      <Text style={s.title}>AinSutra (আইনসূত্র)</Text>
      <Text style={s.sub}>
        Smart Citizen Legal Rights & Pro-Bono Aid Matching
      </Text>

      {ACTIONS.map((a) => (
        <TouchableOpacity
          key={a.path}
          style={s.card}
          onPress={() => router.push(a.path as any)}
        >
          <View style={s.iconWrap}>
            <Ionicons name={a.icon as any} size={24} color="#d4a24c" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.cardTitle}>{a.title}</Text>
            <Text style={s.cardSub}>{a.sub}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8a7a6a" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#150e0a" },
  title: {
    color: "#f3e6d3",
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
  },
  sub: {
    color: "#c9b8a0",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
    marginBottom: 18,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#231810",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3a2a1a",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: { color: "#f3e6d3", fontSize: 16, fontWeight: "600" },
  cardSub: { color: "#a8977f", fontSize: 12, marginTop: 2 },
});
