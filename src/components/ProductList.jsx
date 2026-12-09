import React from 'react';
import { ProductCard } from './ProductCard';

export function ProductList({ products, searchQuery, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No products found</p>
        <p className="empty-subtitle">
          No items match &ldquo;{searchQuery}&rdquo;. Try another keyword.
        </p>
      </div>
    );
  }

  return (
    <section className="product-grid" aria-label="Product catalog">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}
