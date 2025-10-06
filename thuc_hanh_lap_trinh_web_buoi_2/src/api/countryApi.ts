import axios from "axios";
import type { Country } from "../types";

const BASE_URL =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,region";

export const fetchCountries = async (): Promise<Country[]> => {
  const res = await axios.get<Country[]>(BASE_URL);
  return res.data;
};
