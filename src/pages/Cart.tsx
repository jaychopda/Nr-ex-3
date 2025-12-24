import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart, decreaseQuantity } from "../redux/slices/cart";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state: any) => state.cart.items);

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-section">
      <h2>Cart</h2>

      {items.length === 0 && <p className="cart-empty">Cart is empty</p>}

      {items.map((item: any) => (
        <div key={item.id} className="cart-item">
          <h4>{item.title}</h4>
          <p>
            ₹{item.price} × {item.quantity}
          </p>
          <div className="cart-item-buttons">
            <button className="btn-remove" onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
            <button className="btn-decrease" onClick={() => dispatch(decreaseQuantity(item.id))}>Decrease</button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <div className="cart-divider"></div>
          <div className="cart-total">
            Total: <span>₹{total}</span>
          </div>

          <button className="btn-clear-cart" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}
