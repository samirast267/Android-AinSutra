import { API_URL } from "@/config";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Msg = { role: "user" | "ai"; text: string };

export default function Assistant() {
  const insets = useSafeAreaInsets();
  const [kb, setKb] = useState(0);
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "ai",
      text: "আমি AinSutra Legal Assistant। আপনার আইনি প্রশ্ন লিখুন। (এটি সাধারণ তথ্য, আইনি পরামর্শ নয়।)",
    },
  ]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const a = Keyboard.addListener("keyboardDidShow", (e) =>
      setKb(e.endCoordinates.height),
    );
    const b = Keyboard.addListener("keyboardDidHide", () => setKb(0));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);

  async function ask() {
    const question = q.trim();
    if (!question || busy) return;
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setQ("");
    setBusy(true);
    try {
      const r = await fetch(`${API_URL}/api/ai/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const d = await r.json();
      setMsgs((m) => [
        ...m,
        {
          role: "ai",
          text: r.ok ? d.answer : "Error: " + (d.error || r.status),
        },
      ]);
    } catch (e: any) {
      setMsgs((m) => [
        ...m,
        { role: "ai", text: "Server unreachable: " + e.message },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={[s.root, { paddingBottom: kb }]}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        {msgs.map((m, i) => (
          <View key={i} style={[s.bubble, m.role === "user" ? s.user : s.ai]}>
            <Text style={s.txt}>{m.text}</Text>
          </View>
        ))}
        {busy && <ActivityIndicator color="#d4a24c" style={{ marginTop: 8 }} />}
      </ScrollView>
      <View style={[s.row, { paddingBottom: kb ? 10 : 10 + insets.bottom }]}>
        <TextInput
          style={s.input}
          value={q}
          onChangeText={setQ}
          placeholder="প্রশ্ন লিখুন..."
          placeholderTextColor="#8a7a6a"
          multiline
        />
        <TouchableOpacity style={s.btn} onPress={ask}>
          <Text style={{ color: "#150e0a", fontWeight: "700" }}>Ask</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#150e0a" },
  bubble: { padding: 12, borderRadius: 14, marginBottom: 10, maxWidth: "88%" },
  user: { alignSelf: "flex-end", backgroundColor: "#3a2a1a" },
  ai: { alignSelf: "flex-start", backgroundColor: "#231810" },
  txt: { color: "#f3e6d3", fontSize: 15, lineHeight: 22 },
  row: {
    flexDirection: "row",
    padding: 10,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#3a2a1a",
  },
  input: {
    flex: 1,
    backgroundColor: "#231810",
    color: "#f3e6d3",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxHeight: 100,
  },
  btn: {
    backgroundColor: "#d4a24c",
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: "center",
  },
});
