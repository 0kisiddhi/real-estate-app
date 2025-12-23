import React from "react";
import bld1 from "../../assets/building1.jpg";
import bld2 from "../../assets/building2.jpg";
import bld3 from "../../assets/building3.jpg";

const HomePage = () => {
  return (
    <div>
      {/* HERO */}
      <div className="relative w-full h-[80vh] overflow-hidden z-0">
        {/* Image 1 */}
        <img
          src={bld1}
          className="absolute inset-0 w-full h-full object-cover animate-slide-1"
          alt="Dubai Property"
        />

        {/* Image 2 */}
        <img
          src={bld2}
          className="absolute inset-0 w-full h-full object-cover animate-slide-2"
          alt="Dubai Property"
        />

        {/* Image 3 */}
        <img
          src={bld3}
          className="absolute inset-0 w-full h-full object-cover animate-slide-3"
          alt="Dubai Property"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Find Your Dream Property in Dubai
            </h1>
            <p className="text-lg md:text-xl">
              Luxury apartments, villas & studios
            </p>
            <button className="mt-6 bg-green-600 hover:bg-green-700 transition px-6 py-3 rounded font-semibold">
              Browse Properties
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
