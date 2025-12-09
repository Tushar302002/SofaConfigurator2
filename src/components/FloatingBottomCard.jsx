import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

function FloatingBottomCard() {
  const navigate = useNavigate();

  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    setShowToast(true);

    // Auto-hide after 2 seconds
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleCartPage = () => {
    navigate("/cart");
  };

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <div
          className="
            fixed bottom-28 left-1/2 -translate-x-1/2 
            bg-emerald-600 text-white py-2 px-4 
            rounded-xl shadow-lg 
            animate-fade-in-out
            z-30
          "
        >
          ✔ Item added to cart!
        </div>
      )}

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 w-[480px]">
        <div
          className="
            h-20 w-full 
            bg-white/60 backdrop-blur-lg 
            border border-white/30 
            shadow-lg 
            rounded-3xl 
            flex items-center 
            px-6 gap-5
          "
        >
          {/* Price Section */}
          <div className="flex flex-col justify-center min-w-[100px]">
            <span className="font-mono text-2xl font-bold text-gray-900">
              ₹ 40000
            </span>
            <span className="text-[10px] text-gray-500 uppercase tracking-wide">
              Total
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="
              flex-1 h-14 rounded-xl 
              bg-gradient-to-r from-emerald-500 to-emerald-600 
              text-white font-medium 
              shadow-lg 
              flex items-center justify-center gap-2
              transition-all 
              hover:from-emerald-600 hover:to-emerald-700 
              active:scale-[0.98] 
            "
          >
            <ShoppingCart className="w-5 h-5" />
            Add
          </button>

          {/* Checkout Button */}
          <button
            onClick={handleCartPage}
            className="
              h-14 px-6 rounded-xl 
              bg-gray-900 text-white font-bold 
              shadow-lg 
              hover:bg-black 
              active:scale-[0.98] 
            "
          >
            Go to Cart →
          </button>
        </div>
      </div>
    </>
  );
}

export default FloatingBottomCard;
