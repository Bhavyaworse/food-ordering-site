import { useState, useEffect } from "react";
import MenuGrid from "./components/MenuGrid";
import CartSidebar from "./components/CartSidebar";
import menuItems from "./assets/menuData";

function App() {
  const [cart, setCart] = useState(() => {
    // Persistent storage via localStorage
    try {
      const saved = localStorage.getItem("foodhub_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Persist cart to localStorage on every change
  useEffect(() => {
    localStorage.setItem("foodhub_cart", JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2000);
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`${item.name} added to cart!`);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-[#1a1a1a] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🍔</span>
          <span className="font-display text-xl text-[#f5f5f0]">
            Food<span className="text-[#ff6b35]">Hub</span>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1 bg-[#1a1a1a] rounded-full px-1 py-1">
          {["Menu", "Popular", "Offers"].map((tab) => (
            <button key={tab} className="px-4 py-1.5 rounded-full text-sm text-[#666] hover:text-[#f5f5f0] transition-colors">
              {tab}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 bg-[#ff6b35] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#e55a25] transition-all hover:shadow-[0_4px_15px_rgba(255,107,53,0.4)]"
        >
          🛒 Cart
          {totalItems > 0 && (
            <span className="bg-white text-[#ff6b35] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pop">
              {totalItems}
            </span>
          )}
        </button>
      </nav>

      {/* Main Layout */}
      <div className="flex flex-1 relative">
        {/* Menu */}
        <MenuGrid
          items={menuItems}
          onAddToCart={handleAddToCart}
          cart={cart}
        />

        {/* Cart Sidebar - hidden on mobile unless opened */}
        <div className="hidden lg:flex w-[360px] flex-shrink-0 sticky top-16 h-[calc(100vh-64px)]">
          <CartSidebar
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            isOpen={true}
            onClose={() => {}}
          />
        </div>

        {/* Mobile Cart Overlay */}
        <CartSidebar
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-[#ff6b35]/40 text-[#f5f5f0] text-sm px-5 py-3 rounded-full shadow-xl animate-fade-in z-50 flex items-center gap-2">
          <span className="text-[#ff6b35]">✓</span> {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
