import React from 'react';
import { useCart } from '../context/CartContext';

export function CartDrawer({
  isOpen,
  onClose,
  onRequestRemove,
  onRequestCheckout,
}) {
  const { items, totalQuantity, totalPrice, updateQuantity } = useCart();

  if (!isOpen) return null;

  const handleStep = (item, delta) => {
    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      onRequestRemove(item);
      return;
    }
    updateQuantity(item.id, nextQty);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="drawer"
        aria-label="Shopping cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h2>Shopping Cart ({totalQuantity})</h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="cart-empty">Your shopping cart is empty.</p>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <span className="cart-item-emoji" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <div>
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">
                        ${item.price.toFixed(2)} each · Subtotal: $
                        {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleStep(item, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      className="qty-input"
                      value={item.quantity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 1) updateQuantity(item.id, val);
                      }}
                      aria-label={`Quantity of ${item.name}`}
                    />
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleStep(item, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="qty-btn qty-btn-multi"
                      onClick={() => handleStep(item, 5)}
                      aria-label={`Add 5 more of ${item.name}`}
                    >
                      +5
                    </button>
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => onRequestRemove(item)}
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="drawer-footer">
          <div className="cart-summary">
            <span>Total Items: {totalQuantity}</span>
            <span className="cart-total">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={items.length === 0}
            onClick={onRequestCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
