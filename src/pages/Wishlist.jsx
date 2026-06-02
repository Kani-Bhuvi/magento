import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  return (
    <div className="container">
      <h1>Wishlist</h1>

      {wishlist.length === 0 ? (
        <h3>No items in wishlist</h3>
      ) : (
        <div className="products-grid">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="product-card"
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <h3>{item.title}</h3>

              <p>₹{item.price}</p>

              <button
                onClick={() =>
                  removeFromWishlist(
                    item.id
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;