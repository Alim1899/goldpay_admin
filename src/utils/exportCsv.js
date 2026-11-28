import { toISO } from "./dates";

// columns: [{ key, label, csv? }] — csv(row) თუ მნიშვნელობა სხვანაირად უნდა ჩაიწეროს
export const exportCsv = (rows, columns, fileName) => {
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = columns.map((c) => escape(c.label)).join(",");
  const body = rows
    .map((r) => columns.map((c) => escape(c.csv ? c.csv(r) : r[c.key])).join(","))
    .join("\n");

  // BOM, რომ Excel-მა ქართული სწორად წაიკითხოს
  const blob = new Blob(["\uFEFF" + header + "\n" + body], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileName}_${toISO(new Date())}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};