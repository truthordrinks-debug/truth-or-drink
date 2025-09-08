import React, { useState } from "react";
import { Link } from "react-router-dom";

function BuyMeACoffee() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-12 lg:bottom-6 sm:bottom-12 md:bottom-12 right-6 z-50">
      <div className="relative inline-flex items-center">
        {/* Close Button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute -top-4 -right-4 bg-red-500 text-white text-sm w-7 h-7 flex items-center justify-center rounded-full shadow hover:bg-red-600 z-50"
        >
          ×
        </button>

        {/* Coffee Link */}
        <Link
          to="/buy-me-a-coffee"
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-yellow-400 text-black font-semibold shadow-lg hover:bg-yellow-500 hover:shadow-2xl transition-all duration-300 border border-yellow-300 backdrop-blur-sm"
        >
          <span className="text-xl animate-pulse">☕</span>
          <span className="text-base">Buy Me a Coffee</span>
        </Link>
      </div>
    </div>
  );
}

export default BuyMeACoffee;
