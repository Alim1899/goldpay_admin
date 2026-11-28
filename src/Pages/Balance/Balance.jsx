import List from "../../Components/List/List";
import Money from "../../Components/Money/Money";
import { getBalanceHistory } from "../../mock/api/balance";

const columns = [
  { key: "id", label: "ID" },
  { key: "type", label: "ტიპი" },
  { key: "amount", label: "თანხა", render: (b) => <Money value={b.amount} /> },
  { key: "status", label: "სტატუსი", show: "desktop", status: true },
  { key: "date", label: "თარიღი", show: "desktop" },
  { key: "comment", label: "კომენტარი", show: "desktop" },
];

const filters = [
  {
    name: "type",
    placeholder: "ტიპი",
    options: [
      { value: "transfer", label: "transfer" },
      { value: "withdraw", label: "withdraw" },
      { value: "commission", label: "commission" },
    ],
  },
];

const Balance = () => (
  <List
    title="ბალანსის მოძრაობა"
    queryKey="balance"
    fetcher={getBalanceHistory}
    columns={columns}
    filters={filters}
    searchPlaceholder={null}
    exportName="balance"
    emptyText="მოძრაობა ვერ მოიძებნა"
  />
);

export default Balance;