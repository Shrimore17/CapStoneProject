import styles from "../styles/converter.module.css";

export default function QuickPairs({ pairs, activePair, onSelect }) {
  const [activeFrom, activeTo] = activePair;

  return (
    <div className={styles.card}>
      <p className={styles.sectionLabel}>Quick pairs</p>
      <div className={styles.pairsGrid}>
        {pairs.map(([from, to]) => {
          const isActive = from === activeFrom && to === activeTo;
          return (
            <button
              key={`${from}-${to}`}
              onClick={() => onSelect(from, to)}
              className={`${styles.chipBtn} ${isActive ? styles.chipActive : ""}`}
            >
              {from} → {to}
            </button>
          );
        })}
      </div>
    </div>
  );
}
