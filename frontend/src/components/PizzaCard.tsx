import { useContext } from "react";
import { CartContext } from "../context/CartContext";

type PizzaCardProps = {
  name: string;
  price: number;
  rating: number;
  image: string;
  onAdd?: () => void; // optional to avoid error
};

function PizzaCard({ name, price, rating, image, onAdd }: PizzaCardProps) {
  return (
    <div className="pizza-card">
      {/* ✅ IMAGE */}
      <img src={image} alt={name} className="pizza-image" />

      <h4>{name}</h4>

      <p>⭐ {rating} • ₹{price}</p>

      <button onClick={onAdd}>Add to Cart</button>
    </div>
  );
}

export default PizzaCard;
