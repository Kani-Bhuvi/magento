import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>₹{product.price}</p>

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

      <button
        onClick={() => addToCart(product)}
      >
        Add To Cart
      </button>

      <button
        onClick={() => addToWishlist(product)}
      >
        ❤️ Wishlist
      </button>
    </div>
  );
}

export default ProductCard;