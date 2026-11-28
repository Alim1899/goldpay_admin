import { MdInfoOutline, MdOutlineEditNote } from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import List from "../../Components/List/List";
import { getDrivers } from "../../mock/api/drivers";
import classes from "./Drivers.module.css";

const columns = [
  { key: "id", label: "ID", show: "mobile" },
  { key: "firstName", label: "სახელი", show: "mobile" },
  { key: "lastName", label: "გვარი" },
  { key: "phone", label: "ტელეფონი", show: "desktop" },
  { key: "vip", label: "VIP", sortable: true, hint: "VIP ქულები", show: "desktop" },
  { key: "createdAt", label: "შექ. თარიღი", show: "desktop" },
  { key: "carProfile", label: "მანქ./პროფ.", show: "desktop" },
  { key: "type", label: "ტიპი", show: "desktop", ellipsis: true },
  { key: "status", label: "სტატუსი", show: "desktop", status: true },
  { key: "received", label: "მიღებული", show: "desktop" },
  { key: "source", label: "წყარო", show: "desktop" },
];

const filters = [
  {
    name: "status",
    placeholder: "სტატუსი",
    options: [
      { value: "active", label: "active" },
      { value: "pending", label: "pending" },
      { value: "blocked", label: "blocked" },
    ],
  },
  {
    name: "source",
    placeholder: "წყარო",
    options: [
      { value: "office", label: "office" },
      { value: "web", label: "web" },
      { value: "app", label: "app" },
      { value: "referral", label: "referral" },
    ],
  },
];

const Drivers = () => (
  <List
    title="მძღოლების სია"
    queryKey="drivers"
    fetcher={getDrivers}
    columns={columns}
    filters={filters}
    searchPlaceholder="სახელი, მობილური"
    copyUrl="https://goldpay.ge/register"
    exportName="drivers"
    defaultMonths={2}
    emptyText="მძღოლები ვერ მოიძებნა"
    rowActions={() => (
      <>
        <button title="დეტალები" className={classes.blue}><MdInfoOutline /></button>
        <button title="რედაქტირება" className={classes.blue}><MdOutlineEditNote /></button>
        <button title="ავტომობილი" className={classes.car}><FaCarSide /></button>
      </>
    )}
  />
);

export default Drivers;