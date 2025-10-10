// Loding.jsx
import React from "react";

const Loding = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
      {/* Animated spinner */}
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin mb-6"></div>

      {/* Loading text */}
      <h1 className="text-3xl font-bold animate-pulse">Loading...</h1>
    </div>
  );
};

export default Loding;
