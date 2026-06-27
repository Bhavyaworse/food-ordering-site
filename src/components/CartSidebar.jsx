import { useState } from "react";

const CartSidebar = ({ cart, onUpdateQuantity, onRemoveItem, onClearCart, isOpen, onClose }) => {
  const [checkoutState, setCheckoutState] = useState(null); // null | 'confirm' | 'success'
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal - discount + deliveryFee;

  const handlePromo = () => {
    if (promoCode.toUpperCase() === "FOODHUB10") {
      setPromoApplied(true);
    } else {
      alert("Invalid promo code. Try FOODHUB10!");
    }
  };

  const handleCheckout = () => {
    if (checkoutState === null) {
      setCheckoutState("confirm");
    } else if (checkoutState === "confirm") {
      setCheckoutState("success");
      setTimeout(() => {
        onClearCart();
        setCheckoutState(null);
        setPromoApplied(false);
        setPromoCode("");
      }, 2500);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[360px] bg-[#111] border-l border-[#2a2a2a] z-50 flex flex-col transform transition-transform duration-300
          ${isOpen ? "translate-x-0 animate-slide-in" : "translate-x-full"} lg:relative lg:translate-x-0 lg:flex`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#2a2a2a]">
          <div>
            <h2 className="font-display text-xl text-[#f5f5f0]">Your Cart</h2>
            <p className="text-[#555] text-xs">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
          </div>
          <div className="flex items-center gap-3">
            {cart.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-[#555] text-xs hover:text-red-400 transition-colors"
              >
                Clear all
              </button>
            )}
            <button
              onClick={onClose}
              className="lg:hidden w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center text-[#888] hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Order Success State */}
        {checkoutState === "success" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="text-6xl mb-4 animate-pop">🎉</div>
            <h3 className="font-display text-2xl text-[#f5f5f0] mb-2">Order Placed!</h3>
            <p className="text-[#666] text-sm">Your food is being prepared. ETA: 30–40 mins</p>
            <div className="mt-6 w-full bg-[#1a1a1a] rounded-xl p-4 text-left">
              <p className="text-[#ff6b35] text-xs font-semibold mb-1">Order #FH{Math.floor(Math.random() * 9000 + 1000)}</p>
              <p className="text-[#888] text-xs">Track your order in the app</p>
            </div>
          </div>
        )}

        {/* Empty Cart */}
        {cart.length === 0 && checkoutState !== "success" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <span className="text-5xl mb-4">🛒</span>
            <h3 className="text-[#f5f5f0] font-semibold mb-2">Cart is empty</h3>
            <p className="text-[#555] text-sm">Add some items to get started</p>
          </div>
        )}

        {/* Cart Items */}
        {cart.length > 0 && checkoutState !== "success" && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 bg-[#1a1a1a] rounded-xl p-3 border border-[#2a2a2a] animate-fade-in"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    onError={(e) => { e.target.src = `https://placehold.co/56x56/2a2a2a/ff6b35?text=🍴`; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[#f5f5f0] text-sm font-medium truncate">{item.name}</p>
                    <p className="text-[#ff6b35] text-xs font-semibold">₹{item.price} each</p>
                    <p className="text-[#555] text-xs">Subtotal: ₹{item.price * item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-[#2a2a2a] text-[#f5f5f0] flex items-center justify-center hover:bg-[#ff6b35] transition-colors text-sm font-bold"
                    >
                      −
                    </button>
                    <span className="text-[#f5f5f0] text-sm font-bold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-[#2a2a2a] text-[#f5f5f0] flex items-center justify-center hover:bg-[#ff6b35] transition-colors text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="p-4 border-t border-[#2a2a2a] space-y-3">
              {/* Promo Code */}
              {!promoApplied ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-[#f5f5f0] text-xs placeholder:text-[#555] focus:outline-none focus:border-[#ff6b35]"
                  />
                  <button
                    onClick={handlePromo}
                    className="px-3 py-2 bg-[#2a2a2a] text-[#888] text-xs rounded-lg hover:bg-[#ff6b35] hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-[#ff6b35]/10 border border-[#ff6b35]/30 rounded-lg px-3 py-2">
                  <span className="text-[#ff6b35] text-xs font-semibold">✓ FOODHUB10 applied (-10%)</span>
                  <button onClick={() => setPromoApplied(false)} className="text-[#555] text-xs hover:text-red-400">Remove</button>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-[#666]">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-xs text-green-400">
                    <span>Promo discount</span>
                    <span>−₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#666]">
                  <span>Delivery {subtotal >= 499 ? "(Free! 🎉)" : ""}</span>
                  <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#f5f5f0] pt-1.5 border-t border-[#2a2a2a]">
                  <span>Total</span>
                  <span className="text-[#ff6b35]">₹{total}</span>
                </div>
              </div>

              {/* Checkout Button */}
              {checkoutState === "confirm" ? (
                <div className="space-y-2">
                  <p className="text-[#888] text-xs text-center">Confirm your order?</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCheckoutState(null)}
                      className="flex-1 py-2.5 rounded-xl border border-[#2a2a2a] text-[#888] text-sm hover:border-[#ff6b35] hover:text-[#ff6b35] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleCheckout}
                      className="flex-1 py-2.5 rounded-xl bg-[#ff6b35] text-white text-sm font-semibold hover:bg-[#e55a25] transition-colors"
                    >
                      Confirm ✓
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-xl bg-[#ff6b35] text-white font-semibold text-sm hover:bg-[#e55a25] transition-all hover:shadow-[0_4px_20px_rgba(255,107,53,0.4)] active:scale-95"
                >
                  Checkout — ₹{total}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
