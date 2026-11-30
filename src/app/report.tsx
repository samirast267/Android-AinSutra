import { API_URL } from "@/config";
import {
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Report() {
  return (
    <View style={s.root}>
      <Text style={s.title}>Reports</Text>
      <Text style={s.sub}>
        Generate a live PDF report of all lawyers grouped by district, with
        subtotals, pro-bono counts and a grand total.
      </Text>
      <TouchableOpacity
        style={s.btn}
        onPress={() => Linking.openURL(`${API_URL}/api/report/lawyers`)}
      >
        <Text style={s.btnTxt}>Open Lawyers Report (PDF)</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#150e0a", padding: 20 },
  title: { color: "#f3e6d3", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  sub: { color: "#c9b8a0", fontSize: 15, lineHeight: 22, marginBottom: 20 },
  btn: {
    backgroundColor: "#d4a24c",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
  },
  btnTxt: { color: "#150e0a", fontWeight: "700", fontSize: 16 },
});
