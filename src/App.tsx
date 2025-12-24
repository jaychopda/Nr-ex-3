import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <ProductList />
      <Cart />
    </div>
  );
}
