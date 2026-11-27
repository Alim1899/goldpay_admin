const lastNames = [
  "tabagari", "shulaia", "akhchanogli", "aroshidze", "kavteladze", "mukhtarovi",
  "beridze", "kapanadze", "gelashvili", "mamedovi", "lomidze", "abuladze",
  "tsiklauri", "aliev", "jgharkava", "nozadze", "khutsishvili", "huseinovi",
];
const statuses = ["active", "active", "active", "blocked", "pending"];
const sources = ["office", "office", "web", "app", "referral"];
const types = ["ტაქსის მძღოლი", "კურიერი"];

const pad = (n) => String(n).padStart(2, "0");

export const mockDrivers = lastNames.map((lastName, i) => {
  const d = new Date();
  d.setDate(d.getDate() - i * 2);
  d.setHours((i * 7) % 24, (i * 13) % 60);
  return {
    id: i + 1,
    lastName,
    phone: `+9955${String(77680012 + i * 1234567).slice(0, 8)}`,
    vip: i % 4 === 2 ? 0 : Number((((i + 3) * 17.31) % 90).toFixed(4)),
    createdAt: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`,
    carProfile: i % 5 === 3 ? "კი/არა" : "კი/კი",
    type: types[i % 7 === 6 ? 1 : 0],
    status: statuses[i % statuses.length],
    received: "N/A",
    source: sources[i % sources.length],
  };
});