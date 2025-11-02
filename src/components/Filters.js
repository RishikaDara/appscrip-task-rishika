import React from "react";

const Filters = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: "all", name: "All Products" },
    { id: "men's clothing", name: "Men's Clothing" },
    { id: "women's clothing", name: "Women's Clothing" },
    { id: "jewelery", name: "Jewelry" },
    { id: "electronics", name: "Electronics" },
  ];

  const handleCategoryChange = (category) => {
    if (category === "all") {
      onCategoryChange("");
    } else {
      onCategoryChange(category);
    }
  };

  return (
    <aside className="filters">
      <h2 className="filter-title">Filter by Category</h2>
      <div className="filter-group">
        {categories.map((cat) => (
          <label key={cat.id} className="filter-option">
            <input
              type="radio"
              name="category"
              checked={
                cat.id === "all"
                  ? selectedCategory === ""
                  : selectedCategory === cat.id
              }
              onChange={() => handleCategoryChange(cat.id)}
            />
            {cat.name}
          </label>
        ))}
      </div>
    </aside>
  );
};

export default Filters;





