const drivers = [
  ["giorgi mkurnalidze", "+995511130403"],
  ["beqa makadze", "+995511549972"],
  ["giorgi mikaberidze", "+995599056060"],
  ["dimitri beridze", "+995597041488"],
  ["rajhden aslamadze", "+995599545381"],
  ["levan kapanadze", "+995577123456"],
  ["elnur mukhtarovi", "+995555987654"],
  ["nika gelashvili", "+995591234567"],
];
const types = ["personal", "personal", "personal", "company"];
const statuses = ["paid", "paid", "paid", "paid", "pending", "rejected"];
const comments = ["", "", "", "ბონუსი", "", "არასწორი IBAN"];

const pad = (n) => String(n).padStart(2, "0");

let balance = 4407.46;

export const mockTransactions = Array.from({ length: 30 }, (_, i) => {
  const [name, phone] = drivers[i % drivers.length];
  const d = new Date();
  d.setMinutes(d.getMinutes() - i * 47);
  const amount = Number((((i + 1) * 37.13) % 300 + 2.5).toFixed(2));
  const status = statuses[i % statuses.length];
  const row = {
    id: 2362409 - i * 57,
    driver: name,
    phone,
    type: types[i % types.length],
    amount,
    status,
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
    comment: status === "rejected" ? comments[5] : comments[i % 4],
    balance: Number(balance.toFixed(2)),
  };
  if (status === "paid") balance += amount; // უფრო ძველ ტრანზაქციამდე ბალანსი მეტი იყო
  return row;
});