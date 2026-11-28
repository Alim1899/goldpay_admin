import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  MdOutlineFileDownload,
  MdSearch,
  MdOutlineCleaningServices,
  MdContentCopy,
  MdCheck,
  MdInfoOutline,
  MdUnfoldMore,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md";
import { exportCsv } from "../../utils/exportCsv";
import { toISO, monthsAgo } from "../../utils/dates";
import classes from "./List.module.css";

/*
  columns: [{
    key, label,
    show?: "desktop" | "mobile"   — სად ჩანს (ნაგულისხმევად ორივეზე)
    render?: (row) => JSX         — უჯრის შიგთავსი
    csv?: (row) => string         — CSV-ში რა ჩაიწეროს
    sortable?, hint?, ellipsis?
    status?: true                 — უჯრას ფერი მისი მნიშვნელობის მიხედვით (active, paid...)
  }]
  filters: [{ name, placeholder, options: [{ value, label }] }]
*/

const visibility = (show) =>
  show === "desktop" ? classes.desktopOnly : show === "mobile" ? classes.mobileOnly : "";

const CopyLink = ({ url }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={classes.link}>
      <span title={url}>{url}</span>
      <button type="button" onClick={handleCopy} aria-label="კოპირება">
        {copied ? <MdCheck color="var(--green)" /> : <MdContentCopy />}
      </button>
    </div>
  );
};

const List = ({
  title,
  queryKey,
  fetcher,
  columns,
  filters = [],
  searchPlaceholder = "ძებნა",
  copyUrl,
  rowActions,
  exportName = "export",
  defaultMonths = 1,
  emptyText = "ჩანაწერები ვერ მოიძებნა",
  rowKey = "id",
}) => {
  const emptyFilters = useMemo(
    () => Object.fromEntries([["search", ""], ...filters.map((f) => [f.name, ""])]),
    [filters],
  );

  const [from, setFrom] = useState(toISO(monthsAgo(defaultMonths)));
  const [to, setTo] = useState(toISO(new Date()));
  const [draft, setDraft] = useState(emptyFilters);
  const [applied, setApplied] = useState(emptyFilters);
  const [sort, setSort] = useState({ key: null, dir: null }); // dir: "asc" | "desc"

  const params = { ...applied, from, to };
  const { data = [], isLoading, isError } = useQuery({
    queryKey: [queryKey, params],
    queryFn: () => fetcher(params),
    placeholderData: (prev) => prev,
  });

  const rows = useMemo(() => {
    if (!sort.dir) return data;
    const k = sort.key;
    return [...data].sort((a, b) =>
      sort.dir === "asc" ? (a[k] > b[k] ? 1 : -1) : a[k] < b[k] ? 1 : -1,
    );
  }, [data, sort]);

  const toggleSort = (key) =>
    setSort((p) => {
      if (p.key !== key) return { key, dir: "desc" };
      if (p.dir === "desc") return { key, dir: "asc" };
      return { key: null, dir: null };
    });

  const handleSearch = (e) => {
    e.preventDefault();
    setApplied(draft);
  };

  const handleReset = () => {
    setDraft(emptyFilters);
    setApplied(emptyFilters);
  };

  const colSpan = columns.length + (rowActions ? 1 : 0);

  const SortIcon = ({ colKey }) => {
    if (sort.key !== colKey) return <MdUnfoldMore />;
    return sort.dir === "asc" ? <MdArrowUpward /> : <MdArrowDownward />;
  };

  return (
    <div className={classes.page}>
      <div className={classes.head}>
        <h1 className={classes.title}>{title}</h1>
        <div className={classes.headActions}>
          <input type="date" className={classes.date} value={from} max={to} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" className={classes.date} value={to} min={from} onChange={(e) => setTo(e.target.value)} />
          <button
            className={classes.primary}
            onClick={() => exportCsv(rows, columns, exportName)}
            disabled={!rows.length}
          >
            <MdOutlineFileDownload />
            <span className={classes.btnText}>ჩამოტვირთვა</span>
          </button>
        </div>
      </div>

      <form className={classes.filters} onSubmit={handleSearch}>
        <input
          className={`${classes.input} ${classes.search}`}
          placeholder={searchPlaceholder}
          value={draft.search}
          onChange={(e) => setDraft({ ...draft, search: e.target.value })}
        />
                {searchPlaceholder && (
          <input
            className={`${classes.input} ${classes.search}`}
            placeholder={searchPlaceholder}
            value={draft.search}
            onChange={(e) => setDraft({ ...draft, search: e.target.value })}
          />
        )}
        {filters.map((f, i) => (
          <select
            key={f.name}
            // ძებნის ველი თუ არ არის, პირველი select დგება მის ადგილას (მობილურზე ღილაკის გვერდით)
            className={`${classes.select} ${!searchPlaceholder && i === 0 ? classes.search : ""}`}
            value={draft[f.name]}
            onChange={(e) => setDraft({ ...draft, [f.name]: e.target.value })}
          >
            <option value="">{f.placeholder}</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        ))}
        <button type="submit" className={`${classes.primary} ${classes.searchBtn}`}>
          <MdSearch />
          <span className={classes.btnText}>ძებნა</span>
        </button>
        <button type="button" className={`${classes.secondary} ${classes.reset}`} onClick={handleReset}>
          <MdOutlineCleaningServices /> გასუფთავება
        </button>
        {copyUrl && <CopyLink url={copyUrl} />}
      </form>

      <div className={classes.tableWrap}>
        <table className={classes.table}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={visibility(c.show)}>
                  <span className={classes.th}>
                    {c.label}
                    {c.hint && <MdInfoOutline title={c.hint} />}
                    {c.sortable && (
                      <button
                        type="button"
                        className={classes.sortBtn}
                        onClick={() => toggleSort(c.key)}
                        aria-label="დალაგება"
                      >
                        <SortIcon colKey={c.key} />
                      </button>
                    )}
                  </span>
                </th>
              ))}
              {rowActions && <th className={classes.desktopOnly} />}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={colSpan} className={classes.empty}>იტვირთება...</td></tr>
            )}
            {isError && (
              <tr><td colSpan={colSpan} className={classes.empty}>დაფიქსირდა შეცდომა</td></tr>
            )}
            {!isLoading && !isError && rows.length === 0 && (
              <tr><td colSpan={colSpan} className={classes.empty}>{emptyText}</td></tr>
            )}
            {rows.map((row) => (
              <tr key={row[rowKey]}>
                {columns.map((c) => (
                  <td
                    key={c.key}
                    title={c.ellipsis ? row[c.key] : undefined}
                    className={[
                      visibility(c.show),
                      c.ellipsis && classes.ellipsis,
                      c.status && classes[row[c.key]],
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
                {rowActions && (
                  <td className={classes.desktopOnly}>
                    <div className={classes.actions}>{rowActions(row)}</div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default List;