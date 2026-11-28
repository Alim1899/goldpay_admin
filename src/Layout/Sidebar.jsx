import { NavLink } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdOutlinePerson,
  MdOutlineCurrencyExchange,
  MdOutlineAccountBalanceWallet,
  MdOutlineCarRental,
  MdStarOutline,
  MdOutlineCardGiftcard,
  MdOutlineTune,
} from "react-icons/md";
import classes from "./Layout.module.css";

const links = [
  { to: "/dashboard", label: "დეშბორდი", icon: MdOutlineDashboard },
  { to: "/drivers", label: "მძღოლები", icon: MdOutlinePerson },
  { to: "/transactions", label: "ტრანზაქციები", icon: MdOutlineCurrencyExchange },
  { to: "/balance", label: "ბალანსის მოძრაობა", icon: MdOutlineAccountBalanceWallet },
  { to: "/rent", label: "გაქირავება", icon: MdOutlineCarRental },
  { to: "/bonuses", label: "გაცემული ბონუსები", icon: MdStarOutline },
  { to: "/loyalty", label: "ლოიალობა", icon: MdOutlineCardGiftcard },
  { to: "/terms", label: "სამუშაო პირობები", icon: MdOutlineTune },
];

const Sidebar = ({ collapsed, open, onClose }) => (
  <>
    {open && <div className={classes.overlay} onClick={onClose} />}

    <aside
      className={`${classes.sidebar} ${collapsed ? classes.collapsed : ""} ${open ? classes.open : ""}`}
    >
      <div className={classes.logo}>
        <span className={classes.logoGold}>{collapsed ? "G" : "GOLD"}</span>
        {!collapsed && <span className={classes.logoPay}>PAY</span>}
      </div>

      <nav className={classes.nav}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            onClick={onClose}
            className={({ isActive }) =>
              `${classes.link} ${isActive ? classes.active : ""}`
            }
          >
            <Icon className={classes.linkIcon} />
            {!collapsed && <span className={classes.linkText}>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className={classes.promo}>
          <h3>Taxi service</h3>
          <p>ავტომობილების ტაქსიზე გაქირავების პლატფორმა</p>
        </div>
      )}
    </aside>
  </>
);

export default Sidebar;