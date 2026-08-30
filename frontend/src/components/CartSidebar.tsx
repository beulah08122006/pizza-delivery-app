import { useCart } from "../context/CartContext";

const CartSidebar = () => {
  const { cart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/payment/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: total }),
        }
      );

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url; // 🔥 Stripe redirect
      } else {
        alert("Payment Failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Payment Failed ❌");
    }
  };

  return (
    <div className="cart-sidebar">
      <h3>🛒 Your Cart</h3>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <p><strong>{item.name}</strong></p>
              <p>Size: {item.size}</p>
              <p>Toppings: {item.toppings.join(", ") || "None"}</p>
              <p>₹{item.price}</p>
            </div>
          ))}

          <hr />
          <h4>Total: ₹{total}</h4>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
};

export default CartSidebar;
