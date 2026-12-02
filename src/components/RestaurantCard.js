import { Link } from "react-router-dom";

const RestaurantCard = ({ recipe }) => (
  <Link className="recipe-link" to={`/restaurant/${recipe.id}`}>
    <article className="res-card">
      <img src={recipe.image} alt={recipe.name} loading="lazy" />
      <h2>{recipe.name}</h2>
      <p>{recipe.cuisine} · {recipe.mealType?.join(", ")}</p>
      <p>⭐ {recipe.rating} <span className="muted">({recipe.reviewCount} reviews)</span></p>
      <p>⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min · {recipe.difficulty}</p>
    </article>
  </Link>
);

export default RestaurantCard;
