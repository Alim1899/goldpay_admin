import { mockTerms } from "../terms";

// ბექენდი რომ მზად იქნება, მხოლოდ ეს ფუნქციები შეიცვლება fetch-ით
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

let terms = mockTerms.map((t) => ({ ...t }));

export const getTerms = async () => {
  await delay(300);
  return terms.map((t) => ({ ...t }));
};

// patch: { active?, priority?, limit? }
export const updateTerm = async (id, patch) => {
  await delay(300);
  terms = terms.map((t) => {
    if (t.id === id) return { ...t, ...patch };
    // პრიორიტეტი მხოლოდ ერთს შეიძლება ჰქონდეს
    if (patch.priority) return { ...t, priority: false };
    return t;
  });
  return terms.find((t) => t.id === id);
};