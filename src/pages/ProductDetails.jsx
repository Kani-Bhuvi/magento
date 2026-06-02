import { useParams } from "react-router-dom";
import { useContext } from "react";

import products from "../data/products";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } =
    useContext(CartContext);

  const { addToWishlist } =
    useContext(WishlistContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="container">
      <div className="details-page">
        <img
          src={product.image}
          alt={product.title}
        />

        <div>
          <h1>{product.title}</h1>

          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          <button
            onClick={() =>
              addToCart(product)
            }
          >
            Add To Cart
          </button>

          <button
            onClick={() =>
              addToWishlist(product)
            }
          >
            ❤️ Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;