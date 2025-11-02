import React from "react";
import { ShoppingCart } from "lucide-react";

const Header = ({ searchTerm, onSearchChange, cartCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="logo">ShopEase</div>
      <input
        type="text"
        className="search-input"
        placeholder="Search for products..."
        value={searchTerm}
        onChange={onSearchChange}
      />
      <div className="cart-icon" onClick={onCartClick}>
        <ShoppingCart size={24} />
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </header>
  );
};

export default Header;






