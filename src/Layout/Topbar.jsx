import { useQuery } from "@tanstack/react-query";
import { MdMenuOpen, MdStar, MdNotificationsNone, MdOutlineSettings } from "react-icons/md";
import { FaLariSign } from "react-icons/fa6";
import { getAdminSummary } from "../mock/api/drivers";
import classes from "./Layout.module.css";

const Topbar = ({ onToggle }) => {
  const { data } = useQuery({ queryKey: ["adminSummary"], queryFn: getAdminSummary });

  return (
    <header className={classes.topbar}>
      <div className={classes.topLeft}>
        <button className={classes.iconBtn} onClick={onToggle} aria-label="მენიუ">
          <MdMenuOpen />
        </button>
        <span className={classes.rating}>
          <MdStar className={classes.star} />
          {data ? data.rating.toFixed(1) : "–"}
        </span>
      </div>

      <div className={classes.topRight}>
        <button className={classes.iconBtn} aria-label="შეტყობინებები">
          <MdNotificationsNone />
        </button>
        <span className={classes.balance}>
          {data ? data.balance.toFixed(2) : "–"}
          <FaLariSign />
        </span>
        <button className={classes.iconBtn} aria-label="პარამეტრები">
          <MdOutlineSettings />
        </button>
      </div>
    </header>
  );
};

export default Topbar;