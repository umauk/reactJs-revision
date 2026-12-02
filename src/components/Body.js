import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";

const Body = () => {
  const [resList, setResList] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/recipes?limit=30");
      if (!response.ok) throw new Error("Could not load recipes.");
      const json = await response.json();
      setAllRecipes(json.recipes);
      setResList(json.recipes);
    } catch (error) {
      setError(error.message || "Could not load recipes.");
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = () => {
    const filtered = allRecipes.filter(
      (recipe) => recipe.rating > 4.7
    );
    setResList(filtered);
  };

  if (loading) {
    return <div className="res-container"><Shimmer /></div>;
  }

  const searchRestaurants = () => {
    const filtered = allRecipes.filter(
      (recipe) => recipe.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setResList(filtered);
  };

  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="Search recipes..." value={searchText} onChange={(e) => setSearchText(e.target.value)} />
        <button onClick={searchRestaurants}>Search</button>
        <button className="filter-btn" onClick={filteredRestaurants}>
          Top rated
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="res-container">
        {resList.map((recipe) => (
          <RestaurantCard
            key={recipe.id}
            recipe={recipe}
          />
        ))}
        {!error && resList.length === 0 && <p>No recipes found. Try another search.</p>}
      </div>
    </div>
  );
};

export default Body;
