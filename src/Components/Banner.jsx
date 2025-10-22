import React from "react";
import { assets } from "../assets/assets";
const Banner = () => {
  return (
    <div id="Home" className="relative w-full h-[80vh]">
      <img
        src={assets.bg3} alt="School Banner"  className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col justify-center items-center bg-opacity-60 text-black text-center px-4 ">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
Welcome to Bright Future School
        </h1>
        <p className="text-lg md:text-2xl font-medium">
Empowering minds, shaping tomorrow’s leaders.        </p>
      </div>
    </div>
  );
};

export default Banner;
