import React, { useState } from 'react';

export function ProductCard({ product, onAddToCart }) {
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    onAddToCart(product, qty);
    setQty(1);
  };

  return (
    <article className="product-card">
      <div className="product-emoji" aria-hidden="true">
        {product.emoji}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h2 className="product-title">{product.name}</h2>
        <p className="product-desc">{product.description}</p>
      </div>
      <div className="product-footer">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <div className="product-actions">
          <input
            type="number"
            min="1"
            max="99"
            className="qty-input-sm"
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            aria-label={`Quantity for ${product.name}`}
          />
          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
