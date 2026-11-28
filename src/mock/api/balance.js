import { mockBalance } from "../balance";

// ბექენდი რომ მზად იქნება, მხოლოდ ეს ფუნქცია შეიცვლება fetch-ით
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const getBalanceHistory = async ({ type, from, to }) => {
  await delay(400);

  return mockBalance.filter((b) => {
    const date = b.date.slice(0, 10);
    return (!type || b.type === type) && (!from || date >= from) && (!to || date <= to);
  });
};