import React from 'react';
import { useCart } from '../context/CartContext';
import { SearchBar } from './SearchBar';

export function Header({ searchQuery, onSearchChange, onOpenCart }) {
  const { totalQuantity } = useCart();

  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-logo" aria-hidden="true">
            🛒
          </span>
          <div>
            <h1 className="brand-title">TechStore</h1>
            <p className="brand-subtitle">Frontend Architecture Test</p>
          </div>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          onClear={() => onSearchChange('')}
        />

        <button
          type="button"
          className="cart-trigger"
          onClick={onOpenCart}
          aria-label={`Open shopping cart with ${totalQuantity} items`}
        >
          <span>Cart</span>
          <span className="cart-badge">{totalQuantity}</span>
        </button>
      </div>
    </header>
  );
}
