import React from "react";

const CartModal = ({ cartItems, onClose }) => {
  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-items">
              {cartItems.map((item, index) => (
                <li key={index} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <p className="cart-item-title">{item.title}</p>
                    <span className="cart-item-price">${item.price}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-footer">
              <p className="total">
                Total: $
                {cartItems
                  .reduce((sum, item) => sum + item.price, 0)
                  .toFixed(2)}
              </p>
              <button className="checkout-btn">Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;

