import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("All");

  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch && matchesCategory
      );
    }
  );

  return (
    <div className="container">
      <h1>Products</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Accessories</option>
      </select>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;