import { useState } from "react";

const FoodCard = ({ item, onAddToCart, cartQuantity }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    onAddToCart(item);
    setTimeout(() => setIsAdding(false), 300);
  };

  return (
    <div className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#2a2a2a] hover:border-[#ff6b35] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,107,53,0.15)] group animate-fade-in flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={imgError ? `https://placehold.co/400x300/1a1a1a/ff6b35?text=${encodeURIComponent(item.name)}` : item.image}
          alt={item.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-60" />
        
        {/* Badge */}
        {item.badge && (
          <span className="absolute top-3 left-3 bg-[#ff6b35] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {item.badge}
          </span>
        )}

        {/* Cart quantity badge */}
        {cartQuantity > 0 && (
          <span className="absolute top-3 right-3 bg-white text-[#0f0f0f] text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-pop">
            {cartQuantity}
          </span>
        )}

        {/* Rating */}
        <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-yellow-400 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
          ⭐ {item.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-[#f5f5f0] text-base leading-tight">{item.name}</h3>
          <span className="text-[#ff6b35] font-bold text-sm whitespace-nowrap">₹{item.price}</span>
        </div>

        <p className="text-[#888] text-xs leading-relaxed mb-4 flex-1">{item.description}</p>

        <span className="text-[#555] text-xs mb-3 inline-block">{item.category}</span>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 
            ${isAdding 
              ? 'bg-[#ff6b35] text-white scale-95' 
              : cartQuantity > 0
                ? 'bg-[#ff6b35]/20 text-[#ff6b35] border border-[#ff6b35] hover:bg-[#ff6b35] hover:text-white'
                : 'bg-[#ff6b35] text-white hover:bg-[#e55a25]'
            }`}
        >
          {isAdding ? '✓ Added!' : cartQuantity > 0 ? `Add More (${cartQuantity} in cart)` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
