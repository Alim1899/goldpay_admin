import { mockTransactions } from "../transactions";
// ბექენდი რომ მზად იქნება, მხოლოდ ეს ფუნქცია შეიცვლება fetch-ით
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const getTransactions = async ({ search, type, status, from, to }) => {
  await delay(400);
  const q = search.trim().toLowerCase();

  return mockTransactions.filter(
    (t) =>
      (!q || String(t.id).includes(q) || t.phone.includes(q) || t.driver.toLowerCase().includes(q)) &&
      (!type || t.type === type) &&
      (!status || t.status === status) &&
      (!from || t.date >= from) &&
      (!to || t.date <= to),
  );
};