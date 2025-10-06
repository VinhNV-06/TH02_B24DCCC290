import React, { useEffect, useState } from "react";
import { fetchCountries } from "../api/countryApi";
import type { Country } from "../types";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";

const Home: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCountries().then(setCountries);
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      {" "}
      {/* Wrap toàn bộ vào container từ App.css */}
      <h1>Tra cứu Quốc gia</h1> {/* Tiêu đề như ảnh 2 */}
      <SearchBar onSearch={setSearch} />
      <div className="grid">
        {" "}
        {/* Dùng .grid từ App.css thay Tailwind */}
        {filtered.map((country) => (
          <CountryCard key={country.name.common} country={country} />
        ))}
      </div>
    </div>
  );
};

export default Home;
