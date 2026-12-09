import React, { useMemo, useState } from 'react';
import { PRODUCTS } from './data/products';
import { useCart } from './context/CartContext';
import { useDebounce } from './hooks/useDebounce';
import { useToast } from './hooks/useToast';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { CartDrawer } from './components/CartDrawer';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  const { addItem, removeItem, clearCart, totalPrice, totalQuantity } = useCart();
  const { toasts, addToast, dismissToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 200);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [dialogState, setDialogState] = useState({ type: null, item: null });

  const filteredProducts = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [debouncedQuery]);

  const handleAddToCart = (product, quantity) => {
    addItem(product, quantity);
    addToast(`Added ${quantity} × ${product.name} to cart`);
  };

  const handleConfirmDialog = () => {
    if (dialogState.type === 'remove' && dialogState.item) {
      removeItem(dialogState.item.id);
      addToast(`Removed ${dialogState.item.name} from cart`);
    } else if (dialogState.type === 'checkout') {
      clearCart();
      setIsCartOpen(false);
      addToast('Order placed successfully! Thank you for shopping.');
    }
    setDialogState({ type: null, item: null });
  };

  const closeDialog = () => setDialogState({ type: null, item: null });

  return (
    <div className="app">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="main-content">
        <ProductList
          products={filteredProducts}
          searchQuery={debouncedQuery}
          onAddToCart={handleAddToCart}
        />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRequestRemove={(item) => setDialogState({ type: 'remove', item })}
        onRequestCheckout={() => setDialogState({ type: 'checkout', item: null })}
      />

      <ConfirmDialog
        isOpen={dialogState.type === 'remove'}
        title="Remove Item"
        message={
          dialogState.item
            ? `Are you sure you want to remove "${dialogState.item.name}" from your cart?`
            : ''
        }
        confirmLabel="Remove"
        variant="danger"
        onConfirm={handleConfirmDialog}
        onCancel={closeDialog}
      />

      <ConfirmDialog
        isOpen={dialogState.type === 'checkout'}
        title="Confirm Checkout"
        message={`Proceed to checkout with ${totalQuantity} item(s) for a total of $${totalPrice.toFixed(2)}?`}
        confirmLabel="Place Order"
        variant="primary"
        onConfirm={handleConfirmDialog}
        onCancel={closeDialog}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
