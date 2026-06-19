import styles from "../styles/converter.module.css";

function formatNumber(value) {
  return value?.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

export default function ResultDisplay({
  amount,
  fromCurrency,
  toCurrency,
  result,
  rate,
  loading,
  error,
  updatedAt,
}) {
  return (
    <>
      {/* Loading state */}
      {loading && (
        <p className={styles.loadingMsg}>⏳ Fetching live rates…</p>
      )}

      {/* Error state */}
      {error && !loading && (
        <p className={styles.errorMsg}>⚠️ {error}</p>
      )}

      {/* Success state */}
      {result != null && !loading && !error && (
        <div className={styles.resultBox}>
          <p className={styles.resultLabel}>
            {parseFloat(amount).toLocaleString()} {fromCurrency} =
          </p>
          <p className={styles.resultValue}>
            {formatNumber(result)} {toCurrency}
          </p>
          <p className={styles.rateText}>
            1 {fromCurrency} = {rate?.toFixed(4)} {toCurrency}
          </p>
        </div>
      )}

      {/* Last updated timestamp */}
      {updatedAt && (
        <p className={styles.updatedAt}>
          Rates updated at {updatedAt.toLocaleTimeString()}
        </p>
      )}
    </>
  );
}
