import { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';

const FeaturedProducts = ({ onToggleWishlist }) => {
  const [wishlist, setWishlist] = useState(new Set());
  const [showAll, setShowAll] = useState(false);
  const { addToCart } = useCart();
  const { allProducts, searchQuery, searchProducts, setSearchQuery } = useProducts();

  // Filter products based on search query
  const filteredProducts = searchQuery ? searchProducts(searchQuery) : allProducts;
  
  // Show first 8 products initially, then all when "See More" is clicked
  const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);
  const hasMoreProducts = filteredProducts.length > 8;

  // Reset showAll when search query changes
  useEffect(() => {
    setShowAll(false);
  }, [searchQuery]);

  const handleWishlist = (productId) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(productId)) {
      newWishlist.delete(productId);
    } else {
      newWishlist.add(productId);
    }
    setWishlist(newWishlist);
    if (onToggleWishlist) onToggleWishlist(productId);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'fill-[#FFA41C] text-[#FFA41C]'
                : i === fullStars && hasHalfStar
                ? 'fill-[#FFA41C]/50 text-[#FFA41C]/50'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-400">({rating})</span>
      </div>
    );
  };

  const getTagColor = (tag) => {
    if (tag === 'SALE') return 'bg-[#CC0C39] text-white';
    if (tag === 'Design') return 'bg-[#007185] text-white';
    if (tag === 'Printing') return 'bg-[#348A96] text-white';
    if (tag === 'Web Development') return 'bg-[#232F3E] text-white';
    if (tag === 'Photography') return 'bg-[#FF6B35] text-white';
    if (tag === 'Video') return 'bg-[#9B59B6] text-white';
    if (tag === 'Audio') return 'bg-[#FF6B9D] text-white';
    if (tag === 'Marketing') return 'bg-[#FFA500] text-white';
    return 'bg-gray-600 text-white';
  };

  return (
    <section id="shop" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#EAEDED]" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <h2 className="text-2xl font-semibold text-gray-900">
              {searchQuery ? `Search Results (${filteredProducts.length})` : 'Featured Products'}
            </h2>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                }}
                className="text-[#007185] hover:text-[#C7511F] font-medium text-sm"
              >
                Clear Search
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-500 text-lg mb-2">No products found</p>
            <p className="text-gray-400 text-sm">Try searching with different keywords</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {displayedProducts.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 p-4 rounded-lg hover:shadow-lg transition-all duration-300 relative"
            >
              {/* Tags */}
              <div className="absolute top-2 left-2 right-2 flex justify-between z-10">
                <div className="flex gap-1">
                  {product.tag && (
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getTagColor(product.tag)}`}>
                      {product.tag}
                    </span>
                  )}
                  {product.category && product.category !== product.tag && (
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getTagColor(product.category)}`}>
                      {product.category}
                    </span>
                  )}
                </div>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => handleWishlist(product.id)}
                className="absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full shadow-md hover:scale-110 transition-all duration-300 border border-gray-200"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlist.has(product.id)
                      ? 'fill-[#C7511F] text-[#C7511F]'
                      : 'text-gray-400'
                  }`}
                />
              </button>

              {/* Product Image */}
              <div className="mb-3 rounded overflow-hidden bg-gray-50 aspect-square flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/F5F5F5/999999?text=${encodeURIComponent(product.name)}`;
                  }}
                />
              </div>

              {/* Product Info */}
              <h3 className="text-sm font-medium mb-2 text-gray-900 line-clamp-2 min-h-[2.5rem] hover:text-[#C7511F] transition-colors cursor-pointer">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="mb-2 flex items-center gap-1">
                {renderStars(product.rating)}
                <span className="text-xs text-[#007185] hover:text-[#C7511F] ml-1 cursor-pointer">
                  {product.rating}
                </span>
              </div>

              {/* Price */}
              <div className="mb-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#B12704]">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <span className="text-xs text-[#B12704]">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => {
                  addToCart(product);
                  // Optional: Show toast notification or feedback
                }}
                className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
              >
                Add to Cart
              </button>
                </div>
              ))}
            </div>
            
            {/* See More / Show Less Button */}
            {hasMoreProducts && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="bg-white border-2 border-[#FFA41C] text-[#FFA41C] hover:bg-[#FFA41C] hover:text-white font-semibold px-8 py-3 rounded-md transition-all duration-300"
                >
                  {showAll ? 'Show Less' : `See More (${filteredProducts.length - 8} more products)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;

