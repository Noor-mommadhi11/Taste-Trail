import React from "react";
import { Heart, Clock3, Star, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
export default function RecipeCard({ recipe }) {
  const nav = useNavigate();
  const { saved, toggleSaved, itemAvailability } = useApp();
  const yes = saved.includes(recipe.id);
  const soldOut = itemAvailability?.[recipe.id] === false;
  return (
    <article className="recipe-card">
      <div className="recipe-img" onClick={() => nav(`/recipe/${recipe.id}`)}>
        <img src={recipe.image} />
        <button
          className={yes ? "heart saved" : "heart"}
          onClick={(e) => {
            e.stopPropagation();
            toggleSaved(recipe.id);
          }}
        >
          {yes ? <Heart fill="currentColor" /> : <Heart />}
        </button>
        <span className="time">
          <Clock3 size={13} /> {recipe.time} min
        </span>
        {soldOut && <span className="soldout-tag">Sold out</span>}
      </div>
      <div className="recipe-body">
        <div className="recipe-tag">{recipe.category}</div>
        <h3 onClick={() => nav(`/recipe/${recipe.id}`)}>{recipe.name}</h3>
        <p>{recipe.description}</p>
        <div className="recipe-bottom">
          <span>
            <Star fill="currentColor" /> <b>{recipe.rating}</b>{" "}
            <small>({recipe.reviews})</small>
          </span>
          <button
            className="round-arrow"
            onClick={() => nav(`/recipe/${recipe.id}`)}
          >
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
