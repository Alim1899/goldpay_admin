import { FaLariSign } from "react-icons/fa6";
import classes from "./Money.module.css";

const Money = ({ value }) => (
  <span className={classes.money}>
    {Number(value).toFixed(2)} <FaLariSign />
  </span>
);

export default Money;