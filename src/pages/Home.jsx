import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="container">
      <section className="hero">
        <h1>Welcome to E-Shop</h1>
        <p>Discover amazing products at great prices.</p>

        <Link to="/products">
          <button>Shop Now</button>
        </Link>
      </section>

      <section>
        <h2>Featured Products</h2>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;