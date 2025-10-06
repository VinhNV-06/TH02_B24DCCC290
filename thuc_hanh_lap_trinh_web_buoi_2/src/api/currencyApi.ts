import axios from "axios";

export interface Rates {
  [key: string]: number;
}

export interface CurrencyData {
  base_code: string;
  rates: Rates;
}

export const getRates = async (base: string): Promise<Rates> => {
  const res = await axios.get<CurrencyData>(
    `https://open.er-api.com/v6/latest/${base}`
  );
  return res.data.rates;
};
