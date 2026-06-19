import styles from "../styles/converter.module.css";

export default function Button({ onClick }) {
  return (
    <div className={styles.swapRow}>
      <button
        onClick={onClick}
        className={styles.swapBtn}
        title="Swap currencies"
        aria-label="Swap from and to currencies"
      >
        ⇅
      </button>
    </div>
  );
}