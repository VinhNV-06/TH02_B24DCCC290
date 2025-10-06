import React from "react";
import type { Country } from "../types";
import { Link } from "react-router-dom";

interface Props {
  country: Country;
}

const CountryCard: React.FC<Props> = ({ country }) => {
  return (
    <div className="country-card">
      {" "}
      {/* Dùng .country-card từ App.css thay Tailwind */}
      <Link to={`/detail/${country.name.common}`} className="block">
        {" "}
        {/* Link wrap img + tên để click */}
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="country-card img" // Dùng .country-card img từ App.css
        />
        <h3 className="country-card h3">{country.name.common}</h3>{" "}
        {/* Dùng classes từ App.css */}
      </Link>
      <p className="country-card p">
        Dân số: {country.population.toLocaleString()}
      </p>
      <p className="country-card p">Khu vực: {country.region}</p>
      <Link
        to={`/detail/${country.name.common}`}
        className="country-card a" // Dùng .country-card a từ App.css cho "Xem chi tiết"
      >
        Xem chi tiết
      </Link>
    </div>
  );
};

export default CountryCard;
