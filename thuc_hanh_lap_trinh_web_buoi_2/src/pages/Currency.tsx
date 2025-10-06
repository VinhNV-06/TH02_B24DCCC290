import { useEffect, useState } from "react";
import { getRates, Rates } from "../api/currencyApi";
import CurrencyCard from "../components/CurrencyCard";

const Currency = () => {
  const [base, setBase] = useState("USD");
  const [rates, setRates] = useState<Rates>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getRates(base)
      .then(setRates)
      .finally(() => setLoading(false));
  }, [base]);

  return (
    <div>
      <h1>Quy đổi tỉ giá</h1>
      <input
        value={base}
        onChange={(e) => setBase(e.target.value.toUpperCase())}
      />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {Object.entries(rates).map(([currency, rate]) => (
            <CurrencyCard key={currency} currency={currency} rate={rate} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Currency;
