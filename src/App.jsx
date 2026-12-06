
import { useState } from "react";
import { products } from "./challenges/products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts];

  if (sortBy === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "rating") {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  }

  const averagePrice =
    sortedProducts.length > 0
      ? sortedProducts.reduce(
          (sum, product) => sum + product.price,
          0
        ) / sortedProducts.length
      : 0;

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("default");
  };

  return (
    <div className="container">

      <h1>Product Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
        <option value="rating">Rating: High to Low</option>
      </select>

      <button onClick={clearFilters}>
        Clear Filters
      </button>

      <p>
        Showing {sortedProducts.length} of {products.length} products
      </p>

      <p>
        Average Price: ₹{averagePrice.toFixed(2)}
      </p>

      {sortedProducts.length === 0 ? (
        <p>No products found!</p>
      ) : (
        <div className="products">
          {sortedProducts.map((product) => (
            <div className="card" key={product.id}>
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price}</p>
              <p>Rating: ⭐ {product.rating}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;
