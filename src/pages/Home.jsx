import { products } from "../data/products";
import { Link } from "react-router-dom";
import { useCart } from "../context/userCart";
import "../index.css"; // używamy globalnego stylu

export default function Home() {
  const { addToCart } = useCart();

  return (
    <main>
      {/* Hero na górze */}
      <section className="hero">
        <h1>Welcome to Comic Shop 🦸‍♂️</h1>
        <p>Find your favorite comics from Marvel, DC, and more!</p>
        <Link to="#products" className="hero-btn">
          Shop Now
        </Link>
      </section>

      {/* Grid produktów pod hero */}
      <section className="products" id="products">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>{product.price.toFixed(2)} PLN</p>
            <div className="buttons">
              <Link to={`/product/${product.id}`} className="details-btn">
                Details
              </Link>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}