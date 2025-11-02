import React from "react";
import ProductCard from "./ProductCard";

const ProductsSection = ({ products }) => {
  return (
    <section className="products-section">
      <h1 className="section-title">Our Products</h1>
      <div className="product-grid">
        {products.length > 0 ? (
          products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))
        ) : (
          <p className="loading-text">Loading products...</p>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;

