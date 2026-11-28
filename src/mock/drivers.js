const drivers = [
  ["giorgi", "tabagari"], ["ivane", "shulaia"], ["rati", "akhchanogli"],
  ["shalva", "aroshidze"], ["levani", "kavteladze"], ["elnur", "mukhtarovi"],
  ["nika", "beridze"], ["dato", "kapanadze"], ["luka", "gelashvili"],
  ["ramil", "mamedovi"], ["sandro", "lomidze"], ["beka", "abuladze"],
  ["temo", "tsiklauri"], ["orkhan", "aliev"], ["zura", "jgharkava"],
  ["gela", "nozadze"], ["vakho", "khutsishvili"], ["samir", "huseinovi"],
];
const statuses = ["active", "active", "active", "blocked", "pending"];
const sources = ["office", "office", "web", "app", "referral"];
const types = ["ტაქსის მძღოლი", "კურიერი"];

const pad = (n) => String(n).padStart(2, "0");

export const mockDrivers = drivers.map(([firstName, lastName], i) => {
  const d = new Date();
  d.setDate(d.getDate() - i * 2);
  d.setHours((i * 7) % 24, (i * 13) % 60);
  return {
    id: 44896 - i * 41,
    firstName,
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