import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  MdOutlineFileDownload,
  MdSearch,
  MdOutlineCleaningServices,
  MdContentCopy,
  MdCheck,
  MdInfoOutline,
  MdOutlineEditNote,
  MdUnfoldMore,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import { getDrivers } from "../../mock/api/drivers";
import classes from "./Drivers.module.css";

const REGISTER_URL = "https://goldpay.ge/register";

const toISO = (d) => d.toISOString().slice(0, 10);
const today = new Date();
const rangeStart = new Date(today);
rangeStart.setMonth(today.getMonth() - 2);

const statusOptions = [
  { value: "", label: "სტატუსი" },
  { value: "active", label: "active" },
  { value: "pending", label: "pending" },
  { value: "blocked", label: "blocked" },
];
const sourceOptions = [
  { value: "", label: "წყარო" },
  { value: "office", label: "office" },
  { value: "web", label: "web" },
  { value: "app", label: "app" },
  { value: "referral", label: "referral" },
];

const columns = [
  { key: "lastName", label: "გვარი" },
  { key: "phone", label: "ტელეფონი" },
  { key: "vip", label: "VIP", sortable: true, hint: "VIP ქულები" },
  { key: "createdAt", label: "შექ. თარიღი" },
  { key: "carProfile", label: "მანქ./პროფ." },
  { key: "type", label: "ტიპი" },
  { key: "status", label: "სტატუსი" },
  { key: "received", label: "მიღებული" },
  { key: "source", label: "წყარო" },
];

const exportCsv = (rows) => {
  const header = columns.map((c) => c.label).join(",");
  const body = rows
    .map((r) => columns.map((c) => `"${String(r[c.key]).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  // BOM, რომ Excel-მა ქართული სწორად წაიკითხოს
  const blob = new Blob(["\uFEFF" + header + "\n" + body], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `drivers_${toISO(new Date())}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

const Drivers = () => {
  const [from, setFrom] = useState(toISO(rangeStart));
  const [to, setTo] = useState(toISO(today));
  const [draft, setDraft] = useState({ search: "", status: "", source: "" });
  const [applied, setApplied] = useState(draft);
  const [sortDir, setSortDir] = useState(null); // null | "asc" | "desc"
  const [copied, setCopied] = useState(false);

  const filters = { ...applied, from, to };
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["drivers", filters],
    queryFn: () => getDrivers(filters),
    placeholderData: (prev) => prev,
  });

  const rows = useMemo(() => {
    if (!sortDir) return data;
    return [...data].sort((a, b) => (sortDir === "asc" ? a.vip - b.vip : b.vip - a.vip));
  }, [data, sortDir]);

  const toggleSort = () =>
    setSortDir((p) => (p === null ? "desc" : p === "desc" ? "asc" : null));

  const handleSearch = (e) => {
    e.preventDefault();
    setApplied(draft);
  };

  const handleReset = () => {
    const empty = { search: "", status: "", source: "" };
    setDraft(empty);
    setApplied(empty);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(REGISTER_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const SortIcon = sortDir === "asc" ? MdArrowUpward : sortDir === "desc" ? MdArrowDownward : MdUnfoldMore;

  return (
    <div className={classes.page}>
      <div className={classes.head}>
        <h1 className={classes.title}>მძღოლების სია</h1>
        <div className={classes.headActions}>
          <input type="date" className={classes.date} value={from} max={to} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" className={classes.date} value={to} min={from} onChange={(e) => setTo(e.target.value)} />
          <button className={classes.primary} onClick={() => exportCsv(rows)} disabled={!rows.length}>
            <MdOutlineFileDownload /> ჩამოტვირთვა
          </button>
        </div>
      </div>

      <form className={classes.filters} onSubmit={handleSearch}>
        <input
          className={classes.input}
          placeholder="სახელი, მობილური"
          value={draft.search}
          onChange={(e) => setDraft({ ...draft, search: e.target.value })}
        />
        <select
          className={classes.select}
          value={draft.status}
          onChange={(e) => setDraft({ ...draft, status: e.target.value })}
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          className={classes.select}
          value={draft.source}
          onChange={(e) => setDraft({ ...draft, source: e.target.value })}
        >
          {sourceOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button type="submit" className={classes.primary}>
          <MdSearch /> ძებნა
        </button>
        <button type="button" className={classes.secondary} onClick={handleReset}>
          <MdOutlineCleaningServices /> გასუფთავება
        </button>
        <div className={classes.link}>
          <span title={REGISTER_URL}>{REGISTER_URL}</span>
          <button type="button" onClick={handleCopy} aria-label="კოპირება">
            {copied ? <MdCheck color="var(--green)" /> : <MdContentCopy />}
          </button>
        </div>
      </form>

      <div className={classes.tableWrap}>
        <table className={classes.table}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>
                  <span className={classes.th}>
                    {c.label}
                    {c.hint && <MdInfoOutline title={c.hint} />}
                    {c.sortable && (
                      <button className={classes.sortBtn} onClick={toggleSort} aria-label="დალაგება">
                        <SortIcon />
                      </button>
                    )}
                  </span>
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={columns.length + 1} className={classes.empty}>იტვირთება...</td></tr>
            )}
            {isError && (
              <tr><td colSpan={columns.length + 1} className={classes.empty}>დაფიქსირდა შეცდომა</td></tr>
            )}
            {!isLoading && !isError && rows.length === 0 && (
              <tr><td colSpan={columns.length + 1} className={classes.empty}>მძღოლები ვერ მოიძებნა</td></tr>
            )}
            {rows.map((d) => (
              <tr key={d.id}>
                <td>{d.lastName}</td>
                <td>{d.phone}</td>
                <td>{d.vip}</td>
                <td>{d.createdAt}</td>
                <td>{d.carProfile}</td>
                <td className={classes.ellipsis} title={d.type}>{d.type}</td>
                <td className={classes[d.status]}>{d.status}</td>
                <td>{d.received}</td>
                <td>{d.source}</td>
                <td>
                  <div className={classes.actions}>
                    <button title="დეტალები" className={classes.blue}><MdInfoOutline /></button>
                    <button title="რედაქტირება" className={classes.blue}><MdOutlineEditNote /></button>
                    <button title="ავტომობილი" className={classes.car}><FaCarSide /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Drivers;