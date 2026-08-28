import React from "react";
import { Search, X } from "lucide-react";
export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="big-search">
      <Search />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button onClick={() => onChange("")}>
          <X size={17} />
        </button>
      )}
    </div>
  );
}
