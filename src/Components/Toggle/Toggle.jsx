import classes from "./Toggle.module.css";

const Toggle = ({ checked, onChange, disabled, label }) => (
  <label className={classes.toggle} title={label}>
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange(e.target.checked)}
      aria-label={label}
    />
    <span className={classes.track} />
  </label>
);

export default Toggle;