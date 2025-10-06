import React from "react";

interface Props {
  onSearch: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Tìm kiếm quốc gia..."
      className="" // Bỏ Tailwind, dùng default từ App.css (input[type="text"])
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default SearchBar;
