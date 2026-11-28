import { MdOutlineCloudDownload } from "react-icons/md";
import { FaLariSign } from "react-icons/fa6";
import List from "../../Components/List/List";
import { getTransactions } from "../../mock/api/transactions";
import classes from "./Transactions.module.css";

const Money = ({ value }) => (
  <span className={classes.money}>
    {value.toFixed(2)} <FaLariSign />
  </span>
);

const TwoLine = ({ top, bottom }) => (
  <div className={classes.twoLine}>
    <span>{top}</span>
    <span className={classes.sub}>{bottom}</span>
  </div>
);

const columns = [
  { key: "id", label: "ID" },
  {
    key: "driver",
    label: "მძღოლი",
    render: (t) => <TwoLine top={t.driver} bottom={t.phone} />,
    csv: (t) => `${t.driver} ${t.phone}`,
  },
  { key: "type", label: "ტიპი", show: "desktop" },
  { key: "amount", label: "თანხა", render: (t) => <Money value={t.amount} /> },
  { key: "status", label: "სტატუსი", show: "desktop", status: true },
  {
    key: "date",
    label: "თარიღი",
    show: "desktop",
    render: (t) => <TwoLine top={t.date} bottom={t.time} />,
    csv: (t) => `${t.date} ${t.time}`,
  },
  { key: "comment", label: "კომენტარი", show: "desktop" },
  { key: "balance", label: "ბალანსი", show: "desktop", render: (t) => <Money value={t.balance} /> },
];

const filters = [
  {
    name: "type",
    placeholder: "ტიპი",
    options: [
      { value: "personal", label: "personal" },
      { value: "company", label: "company" },
    ],
  },
  {
    name: "status",
    placeholder: "სტატუსი",
    options: [
      { value: "paid", label: "paid" },
      { value: "pending", label: "pending" },
      { value: "rejected", label: "rejected" },
    ],
  },
];

const Transactions = () => (
  <List
    title="ტრანზაქციების სია"
    queryKey="transactions"
    fetcher={getTransactions}
    columns={columns}
    filters={filters}
    searchPlaceholder="მობილური ან ID"
    exportName="transactions"
    emptyText="ტრანზაქციები ვერ მოიძებნა"
    rowActions={() => (
      <button title="ქვითრის ჩამოტვირთვა" className={classes.receipt}>
        <MdOutlineCloudDownload />
      </button>
    )}
  />
);

export default Transactions;