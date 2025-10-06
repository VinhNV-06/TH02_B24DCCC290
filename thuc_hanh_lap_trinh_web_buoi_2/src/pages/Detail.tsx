import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Country } from "../types";

const Detail: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [country, setCountry] = useState<Country | null>(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then((res) => setCountry(res.data[0]));
  }, [name]);

  if (!country) return <p>Đang tải...</p>;

  return (
    <div className="p-4">
      <Link to="/" className="text-blue-500 underline">
        ← Quay lại
      </Link>
      <div className="mt-4">
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="w-60 h-40 object-cover mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{country.name.common}</h2>
        <p>Dân số: {country.population.toLocaleString()}</p>
        <p>Khu vực: {country.region}</p>
      </div>
    </div>
  );
};

export default Detail;
