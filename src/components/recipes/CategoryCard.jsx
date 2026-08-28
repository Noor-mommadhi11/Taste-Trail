import React from "react";
import { useNavigate } from "react-router-dom";
export default function CategoryCard({ category }) {
  const nav = useNavigate();
  return (
    <button
      className={`category-card ${category.color}`}
      onClick={() => nav("/recipes")}
    >
      <span>{category.emoji}</span>
      <b>{category.name}</b>
      <small>{category.desc}</small>
    </button>
  );
}
