import { MODEL_INFO, predict } from "@/ml/classifier";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Predict() {
  const router = useRouter();
  const [text, setText] = useState("");

  const { preds, ms } = useMemo(() => {
    const t = Date.now();
    const p = predict(text);
    return { preds: p, ms: Date.now() - t };
  }, [text]);

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={{ padding: 16, paddingBottom: 60 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={s.title}>AI Case Predictor</Text>
      <Text style={s.sub}>
        On-device machine learning. Type your problem in Bangla, English or
        Banglish and the model predicts the legal category in real time. No
        internet needed.
      </Text>

      <TextInput
        style={s.input}
        value={text}
        onChangeText={setText}
        placeholder="যেমন: আমার জমি দখল করে নিয়েছে..."
        placeholderTextColor="#8a7a6a"
        multiline
      />

      {preds.length === 0 ? (
        <Text style={s.hint}>Start typing to see the prediction…</Text>
      ) : (
        <View style={{ marginTop: 14 }}>
          <Text style={s.result}>Predicted: {preds[0].label}</Text>
          {preds.map((p) => (
            <View key={p.label} style={{ marginTop: 10 }}>
              <View style={s.rowBetween}>
                <Text style={s.lbl}>{p.label}</Text>
                <Text style={s.lbl}>{(p.prob * 100).toFixed(1)}%</Text>
              </View>
              <View style={s.barBg}>
                <View
                  style={[
                    s.barFill,
                    { width: `${Math.max(2, p.prob * 100)}%` },
                  ]}
                />
              </View>
            </View>
          ))}
          <Text style={s.small}>Prediction time: {ms} ms (on this phone)</Text>

          <TouchableOpacity
            style={s.btn}
            onPress={() => router.push("/lawyers" as any)}
          >
            <Text style={s.btnTxt}>Find lawyers →</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={s.info}>
        <Text style={s.infoTitle}>Model info</Text>
        <Text style={s.small}>{MODEL_INFO.name}</Text>
        <Text style={s.small}>
          Trained on-device in {MODEL_INFO.trainMs} ms · {MODEL_INFO.examples}{" "}
          examples · {MODEL_INFO.classes} classes · {MODEL_INFO.features}{" "}
          features
        </Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#150e0a" },
  title: { color: "#f3e6d3", fontSize: 22, fontWeight: "700" },
  sub: {
    color: "#c9b8a0",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
    marginBottom: 14,
  },
  input: {
    backgroundColor: "#231810",
    color: "#f3e6d3",
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    textAlignVertical: "top",
    fontSize: 16,
  },
  hint: { color: "#a8977f", marginTop: 14 },
  result: { color: "#d4a24c", fontSize: 18, fontWeight: "700" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  lbl: { color: "#f3e6d3", fontSize: 14 },
  barBg: {
    height: 10,
    backgroundColor: "#3a2a1a",
    borderRadius: 6,
    marginTop: 4,
    overflow: "hidden",
  },
  barFill: { height: 10, backgroundColor: "#d4a24c", borderRadius: 6 },
  small: { color: "#a8977f", fontSize: 12, marginTop: 10 },
  btn: {
    backgroundColor: "#d4a24c",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 16,
  },
  btnTxt: { color: "#150e0a", fontWeight: "700", fontSize: 16 },
  info: {
    backgroundColor: "#231810",
    borderRadius: 12,
    padding: 12,
    marginTop: 24,
  },
  infoTitle: { color: "#f3e6d3", fontWeight: "700" },
});
