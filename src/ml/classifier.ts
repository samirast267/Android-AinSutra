export type Prediction = { label: string; prob: number };

// Small labelled dataset (English, Bangla, Banglish). Model is trained on-device at startup.
const DATA: Record<string, string[]> = {
  "Family Law": [
    "my husband wants a divorce and refuses to pay maintenance",
    "child custody after separation",
    "dowry harassment by in-laws",
    "talak denmohor and khorposh problem",
    "marriage registration kabin nama problem",
    "স্বামী তালাক দিতে চায় এবং ভরণপোষণ দেয় না",
    "সন্তানের অভিভাবকত্ব নিয়ে বিরোধ",
    "যৌতুকের জন্য শ্বশুরবাড়ির লোকজন নির্যাতন করছে",
    "দেনমোহর ও বিবাহ বিচ্ছেদ",
    "বিয়ের কাবিননামা নিয়ে সমস্যা",
  ],
  "Land & Property": [
    "someone illegally occupied my land",
    "land dispute with neighbor over boundary",
    "tenant refuses to leave my house and rent dispute",
    "land registration mutation khatian record",
    "inheritance share of father property",
    "আমার জমি জোর করে দখল করে নিয়েছে",
    "জমির সীমানা নিয়ে প্রতিবেশীর সাথে বিরোধ",
    "ভাড়াটিয়া বাসা ছাড়ছে না ভাড়াও দিচ্ছে না",
    "খতিয়ান ও নামজারি করতে হবে",
    "বাবার সম্পত্তিতে উত্তরাধিকার অংশ",
    "jomi dokhol kore niyeche",
  ],
  "Labour & Employment": [
    "employer did not pay my salary for three months",
    "i was fired from my job without notice",
    "factory worker overtime wages and workplace injury compensation",
    "no appointment letter leave or provident fund",
    "বেতন না দিয়ে চাকরি থেকে বের করে দিয়েছে",
    "কারখানায় ওভারটাইম মজুরি দেয় না",
    "কর্মক্ষেত্রে দুর্ঘটনায় ক্ষতিপূরণ চাই",
    "চাকরির নিয়োগপত্র ও ছুটি নিয়ে সমস্যা",
    "boss beton dey na chakri theke berey diyeche",
  ],
  "Criminal Law": [
    "police arrested my brother and he needs bail",
    "false case filed against me in court",
    "theft robbery and assault complaint fir",
    "murder case charge sheet and trial",
    "আমার ভাইকে পুলিশ গ্রেফতার করেছে জামিন দরকার",
    "আমার বিরুদ্ধে মিথ্যা মামলা দিয়েছে",
    "চুরি ডাকাতি ও মারামারির এজাহার",
    "থানায় জিডি ও মামলা করতে চাই",
    "hamla mamla thana police",
  ],
  "Cyber Crime": [
    "someone hacked my facebook account",
    "fake profile online harassment and blackmail",
    "my private photos were leaked online",
    "online fraud bkash mobile banking money scam",
    "digital security act cyber crime complaint",
    "আমার ফেসবুক আইডি হ্যাক করেছে",
    "অনলাইনে ভুয়া আইডি খুলে হয়রানি ও ব্ল্যাকমেইল",
    "আমার ব্যক্তিগত ছবি ইন্টারনেটে ছড়িয়ে দিয়েছে",
    "অনলাইন প্রতারণা ও মোবাইল ব্যাংকিংয়ের টাকা চুরি",
  ],
};

function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[\s,.;:!?()"'।\-\/]+/)
    .filter(Boolean);
}

function features(text: string): string[] {
  const out: string[] = [];
  for (const w of words(text)) {
    out.push("w:" + w);
    const p = "^" + w + "$";
    for (let i = 0; i + 3 <= p.length; i++) out.push("c:" + p.slice(i, i + 3));
  }
  return out;
}

const labels = Object.keys(DATA);
const counts: Record<string, Record<string, number>> = {};
const totals: Record<string, number> = {};
const docs: Record<string, number> = {};
const vocab = new Set<string>();
let nDocs = 0;

const t0 = Date.now();
labels.forEach((l) => {
  counts[l] = {};
  totals[l] = 0;
  docs[l] = DATA[l].length;
  DATA[l].forEach((s) => {
    nDocs++;
    features(s).forEach((f) => {
      counts[l][f] = (counts[l][f] || 0) + 1;
      totals[l]++;
      vocab.add(f);
    });
  });
});

export const MODEL_INFO = {
  name: "Naive Bayes text classifier (word + char 3-gram)",
  examples: nDocs,
  classes: labels.length,
  features: vocab.size,
  trainMs: Date.now() - t0,
};

export function predict(text: string): Prediction[] {
  const fs = features(text).filter((f) => vocab.has(f));
  if (!fs.length) return [];
  const V = vocab.size;
  const scores = labels.map((l) => {
    let s = Math.log(docs[l] / nDocs);
    for (const f of fs)
      s += Math.log(((counts[l][f] || 0) + 1) / (totals[l] + V));
    return s;
  });
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return labels
    .map((l, i) => ({ label: l, prob: exps[i] / sum }))
    .sort((a, b) => b.prob - a.prob);
}
