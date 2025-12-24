import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cart";

const products = [
  { id: 1, title: "Laptop", price: 50000 },
  { id: 2, title: "Headphones", price: 2000 },
  { id: 3, title: "Mouse", price: 800 },
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <div className="products-section">
      <h2>Products</h2>

      {products.map(product => (
        <div key={product.id} className="product-item">
          <h4>{product.title}</h4>
          <p>₹{product.price}</p>
          <button onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
