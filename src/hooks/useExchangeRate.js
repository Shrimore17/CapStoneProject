import { useState, useCallback } from "react";
import { CACHE_TTL_MS } from "../constants/currencies";

const ratesCache = {};

async function fetchRates() {
  const cached = ratesCache["USD"];
  const isFresh = cached && Date.now() - cached.timestamp < CACHE_TTL_MS;
  if (isFresh) return cached.rates;

  const res = await fetch("https://open.er-api.com/v6/latest/USD");
  if (!res.ok) throw new Error("Failed to fetch exchange rates.");

  const data = await res.json();
  const rates = { ...data.rates, USD: 1 };

  ratesCache["USD"] = { rates, timestamp: Date.now() };
  return rates;
}

export function useExchangeRate() {
  const [result, setResult]       = useState(null);
  const [rate, setRate]           = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  const convert = useCallback(async (amount, fromCurrency, toCurrency) => {
    const parsed = parseFloat(amount);

    if (!parsed || isNaN(parsed) || parsed <= 0) {
      setError("Please enter a valid positive amount.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const rates        = await fetchRates();
      const fromRate     = rates[fromCurrency];
      const toRate       = rates[toCurrency];


      if (!fromRate || !toRate) throw new Error("Unsupported currency.");

      const exchangeRate = toRate / fromRate;
      setRate(exchangeRate);
      setResult(parsed * exchangeRate);
      
      setUpdatedAt(new Date());
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, rate, loading, error, updatedAt, convert };
}