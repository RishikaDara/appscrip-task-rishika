import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import "./App.css";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // ✅ Fetch product data
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // ✅ Filter logic for both search and category
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // ✅ Add to cart
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div className="App">
      <Helmet>
        <title>ShopEase | Product Listing Page</title>
        <meta
          name="description"
          content="Explore the latest fashion, electronics, and accessories. Filter and browse our high-quality products at ShopEase."
        />
      </Helmet>

      {/* ✅ Header with Search */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        cartCount={cart.length}
        onCartClick={() => setShowCart(!showCart)}
      />

      <main className="main">
        <Filters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <section className="products-section">
          <h1 className="section-title">Our Products</h1>
          <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
        </section>
      </main>

      {/* ✅ Cart Modal */}
      {showCart && (
        <div className="cart-modal">
          <div className="cart-content">
            <h2>Your Cart</h2>
            {cart.length > 0 ? (
              cart.map((item, i) => (
                <div key={i} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <p>{item.title}</p>
                    <span>${item.price}</span>
                  </div>
                </div>
              ))
            ) : (
              <p>Your cart is empty.</p>
            )}
            <button onClick={() => setShowCart(false)} className="btn-primary close-cart">
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;













