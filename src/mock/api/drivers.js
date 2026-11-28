import { mockDrivers } from "../drivers";

// ბექენდი რომ მზად იქნება, მხოლოდ ეს ფუნქციები შეიცვლება fetch-ით
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const getDrivers = async ({ search, status, source, from, to }) => {
  await delay(400);
  const q = search.trim().toLowerCase();

  return mockDrivers.filter((d) => {
    const date = d.createdAt.slice(0, 10);
    return (
      (!q ||
        d.lastName.toLowerCase().includes(q) ||
        d.phone.includes(q) ||
        d.phone.includes(q)) &&
      (!status || d.status === status) &&
      (!source || d.source === source) &&
      (!from || date >= from) &&
      (!to || date <= to)
    );
  });
};

export const getAdminSummary = async () => {
  await delay(200);
  return { rating: 5.0, balance: 4407.46 };
};
