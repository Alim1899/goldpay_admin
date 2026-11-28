const entries = [
  { type: "transfer", amount: 5000, comment: "ბალანსის შევსება" },
  { type: "transfer", amount: 10000, comment: "ბალანსის შევსება" },
  { type: "withdraw", amount: 1500, comment: "თანხის გატანა" },
  { type: "transfer", amount: 5000, comment: "ბალანსის შევსება" },
  { type: "commission", amount: 12.5, comment: "საკომისიო" },
  { type: "transfer", amount: 2000, comment: "ბალანსის შევსება" },
];
const statuses = ["paid", "paid", "paid", "paid", "paid", "pending"];

const pad = (n) => String(n).padStart(2, "0");

export const mockBalance = Array.from({ length: 24 }, (_, i) => {
  const e = entries[i % entries.length];
  const d = new Date();
  d.setHours(d.getHours() - i * 37, (i * 17) % 60);
  return {
    id: 24926 - i * 97,
    type: e.type,
    amount: e.amount,
    status: statuses[i % statuses.length],
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`,
    comment: e.comment,
  };
});