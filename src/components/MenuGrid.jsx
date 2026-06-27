import { useState, useMemo } from "react";
import FoodCard from "./FoodCard";
import { categories } from "../assets/menuData";

const MenuGrid = ({ items, onAddToCart, cart }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const getCartQuantity = (itemId) => {
    const found = cart.find((c) => c.id === itemId);
    return found ? found.quantity : 0;
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  return (
    <div className="flex-1 px-6 py-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[#ff6b35] text-sm font-medium tracking-widest uppercase mb-1">Fresh & Fast</p>
        <h1 className="font-display text-4xl text-[#f5f5f0] mb-2">
          What are you<br /><em>craving today?</em>
        </h1>
        <p className="text-[#666] text-sm">{items.length} items available • Free delivery above ₹499</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]">🔍</span>
        <input
          type="text"
          placeholder="Search burgers, pizza, ramen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl py-3 pl-11 pr-4 text-[#f5f5f0] text-sm placeholder:text-[#555] focus:outline-none focus:border-[#ff6b35] transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#555] hover:text-[#f5f5f0]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200
              ${activeCategory === cat
                ? "bg-[#ff6b35] text-white"
                : "bg-[#1a1a1a] text-[#888] border border-[#2a2a2a] hover:border-[#ff6b35] hover:text-[#ff6b35]"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      {(searchQuery || activeCategory !== "All") && (
        <p className="text-[#555] text-xs mb-4">
          {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""} found
        </p>
      )}

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              cartQuantity={getCartQuantity(item.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="text-6xl mb-4">🍽️</span>
          <h3 className="text-[#f5f5f0] font-semibold text-lg mb-2">Nothing found</h3>
          <p className="text-[#555] text-sm">Try a different search or category</p>
          <button
            onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
            className="mt-4 text-[#ff6b35] text-sm hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default MenuGrid;
