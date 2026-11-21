import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
  const [resList, setResList] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await response.json();
      const restaurants =
        json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants;

      setAllRestaurants(restaurants);
      setResList(restaurants);
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  const filteredRestaurants = () => {
    const filtered = allRestaurants.filter(
      (restaurant) => restaurant.info.avgRating > 4.0
    );
    setResList(filtered);
  };

  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="Search..." />
        <button>Search</button>
        <button className="filter-btn" onClick={filteredRestaurants}>
          Filter
        </button>
      </div>
      <div className="res-container">
        {resList.map((restaurant) => (
          <RestaurantCard
            key={restaurant.info.id}
            restaurant={restaurant.info}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
