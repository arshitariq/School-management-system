import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { assets } from "../assets/assets";
import { Carousel } from "react-responsive-carousel";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="Header" className="container flex mx-auto justify-between items-center py-4 px-4 bg-amber-200 max-w-full">
      <div>
        <img className="w-28 h-auto" src={assets.logo} alt="School Logo" />
      </div>

      <nav className="hidden sm:flex space-x-6 text-gray-800 font-medium gap-10">
        <a href="Header" className="hover:text-amber-400">
          Home
        </a>
        <a href="Admission" className="hover:text-amber-400">
          Admission
        </a>
        <a href="Faculty" className="hover:text-amber-400">
          Faculty
        </a>
        <a href="Vision" className="hover:text-amber-400">
          Vision
        </a>
        <a href="Subjects" className="hover:text-amber-400">
          Subjects
        </a>
      </nav>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="sm:hidden text-3xl text-gray-800 focus:outline-none"
      >
        <GiHamburgerMenu />
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-amber-200 text-gray-800 flex flex-col space-y-3 py-4 px-4 sm:hidden">
          <a href="#" className="hover:text-white">
            Home
          </a>
          <a href="#" className="hover:text-white">
            Admission
          </a>
          <a href="#" className="hover:text-white">
            Faculty
          </a>
          <a href="#" className="hover:text-white">
            Vision
          </a>
          <a href="#" className="hover:text-white">
            Subjects
          </a>
        </div>
      )}


    </div>
  );
};

export default Header;

