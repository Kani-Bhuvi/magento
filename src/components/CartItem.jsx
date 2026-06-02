function CartItem({
  item,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
}) {
  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.title}
      />

      <div>
        <h3>{item.title}</h3>

        <p>₹{item.price}</p>

        <p>Quantity: {item.quantity}</p>

        <button
          onClick={() =>
            increaseQuantity(item.id)
          }
        >
          +
        </button>

        <button
          onClick={() =>
            decreaseQuantity(item.id)
          }
        >
          -
        </button>

        <button
          onClick={() =>
            removeFromCart(item.id)
          }
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;