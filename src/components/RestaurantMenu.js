import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getRecipe = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (response.status === 404) throw new Error("Recipe not found. Choose a recipe from the home page.");
        if (!response.ok) throw new Error("Could not load this recipe. Please try again.");
        setRecipe(await response.json());
      } catch (err) {
        setError(err.message || "Could not load this recipe.");
      } finally {
        setLoading(false);
      }
    };
    getRecipe();
  }, [id]);

  if (loading) return <main className="recipe-detail"><p>Loading recipe...</p></main>;
  if (error) return <main className="recipe-detail"><p className="recipe-error" role="alert">{error}</p><Link className="back-link" to="/">← All recipes</Link></main>;
  if (!recipe) return null;

  return (
    <main className="recipe-detail">
      <Link className="back-link" to="/">← All recipes</Link>
      <div className="recipe-detail-content">
        <img className="recipe-detail-image" src={recipe.image} alt={recipe.name} />
        <div>
          <p className="eyebrow">{recipe.cuisine} · {recipe.mealType?.join(", ")}</p>
          <h1>{recipe.name}</h1>
          <p className="recipe-summary">⭐ {recipe.rating} ({recipe.reviewCount} reviews) · {recipe.difficulty} · {recipe.caloriesPerServing} calories per serving</p>
          <p>Prep {recipe.prepTimeMinutes} min · Cook {recipe.cookTimeMinutes} min · Serves {recipe.servings}</p>
          <h2>Ingredients</h2>
          <ul>{recipe.ingredients?.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
        </div>
      </div>
      <section className="instructions">
        <h2>How to make it</h2>
        <ol>{recipe.instructions?.map((instruction, index) => <li key={`${index}-${instruction}`}>{instruction}</li>)}</ol>
      </section>
    </main>
  );
};

export default RestaurantMenu;
