import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ restaurant }) => {
  const { name, cloudinaryImageId, cuisines, avgRating, costForTwo, areaName } =
    restaurant;

  return (
    <div className="res-card">
      <img src={CDN_URL + cloudinaryImageId} alt={name} />
      <h2>{name}</h2>
      <p>{cuisines.join(", ")}</p>
      <p>Rating: {avgRating}</p>
      <p>{costForTwo}</p>
      <p>{areaName}</p>
    </div>
  );
};

export default RestaurantCard;
