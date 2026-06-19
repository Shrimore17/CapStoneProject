import { useState, useEffect } from "react";

import { CURRENCIES, POPULAR_PAIRS }  from "./constants/currencies";
import { useExchangeRate }            from "./hooks/useExchangeRate";
import AmountInput                    from "./components/AmountInput";
import SwapButton                     from "./components/SwapButton";
import ResultDisplay                  from "./components/ResultDisplay";
import QuickPairs                     from "./components/QuickPairs";
import styles                         from "./styles/converter.module.css";

export default function CurrencyConverter() {
  const [amount, setAmount]             = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency]     = useState("INR");

  const { result, rate, loading, error, updatedAt, convert } = useExchangeRate();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const timer = setTimeout(() => {
      if (amount) convert(amount, fromCurrency, toCurrency);
    }, 500);
    return () => clearTimeout(timer);
  }, [amount, fromCurrency, toCurrency]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleQuickPair = (from, to) => {
    setFromCurrency(from);
    setToCurrency(to);
    setAmount("1");
  };

  // ✅ toLocaleString — with 'e'
  const formattedResult =
    result != null
      ? result.toLocaleString("en-US", { maximumFractionDigits: 4 })
      : "";

  return (
    <div className={styles.page}>

      <div className={styles.card}>
        <h2 className={styles.title}>💱 Currency Converter</h2>

        <AmountInput
          label="Amount"
          value={amount}
          currency={fromCurrency}
          currencies={CURRENCIES}
          onChange={setAmount}
          onCurrencyChange={setFromCurrency}
          onEnter={() => convert(amount, fromCurrency, toCurrency)}
        />

        <SwapButton onClick={handleSwap} />

        <AmountInput
          label="Convert to"
          value={formattedResult}
          currency={toCurrency}
          currencies={CURRENCIES}
          readOnly
          onCurrencyChange={setToCurrency}
        />

        <button
          className={styles.convertBtn}
          onClick={() => convert(amount, fromCurrency, toCurrency)}
          disabled={loading}
        >
          {loading ? "Fetching rates…" : "🔄 Convert"}
        </button>

        <ResultDisplay
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          result={result}
          rate={rate}
          loading={loading}
          error={error}
          updatedAt={updatedAt}
        />
      </div>

      <QuickPairs
        pairs={POPULAR_PAIRS}
        activePair={[fromCurrency, toCurrency]}
        onSelect={handleQuickPair}
      />

    </div>
  );
}