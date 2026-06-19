import styles from "../styles/converter.module.css";

export default function AmountInput({
  value,
  currency,
  currencies,
  readOnly = false,
  onChange,
  onCurrencyChange,
  onEnter,
  label,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onEnter) onEnter();
  };

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div className={styles.inputRow}>
        <input
          type={readOnly ? "text" : "number"}
          value={value}
          readOnly={readOnly}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={readOnly ? "Result" : "Enter amount"}
          min="0"
          className={`${styles.input} ${readOnly ? styles.inputReadOnly : ""}`}
        />
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          className={styles.select}
        >
          {currencies.map(({ code, name }) => (
            <option key={code} value={code}>
              {code} {name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
