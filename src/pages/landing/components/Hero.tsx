import React from "react";
import { ChevronDown, Sparkles, Briefcase, MapPin } from "lucide-react";
import backgroundImage from "../assets/tailor-shop.png";
import Navbar from "./Navbar";

const HeroSection: React.FC = () => {
  return (
    <div className="relative h-screen overflow-hidden">
      <Navbar />
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Note: Corrected typo 'gradient-to-t' to 'bg-gradient-to-t' to work with Tailwind */}
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-black/10"></div>
      </div>

      {/* 3. Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4 md:px-8 pt-20 ">
        {" "}
        {/* Added pt-20 to push content down below the Navbar */}
        <div className="md:flex items-center space-x-2 bg-orange-600/90 text-white text-xs md:text-2xl font-semibold py-2 px-4 rounded-full mb-8 shadow-md hidden">
          {" "}
          {/* Reduced font size for badge */}
          <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
          <span>Monsuroh Excel Stiches</span>
        </div>
        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-serif text-center mb-4 leading-tight"
          style={{ textShadow: "0 4px 6px rgba(0, 0, 0, 0.7)" }}
        >
          Couture Elegance <br />
          <span className="text-yellow-400 font-bold">Redefined</span>
        </h1>
        {/* Subtitle/Description */}
        <p className="text-sm md:text-lg text-center max-w-3xl mb-10 text-gray-200">
          Where timeless sophistication meets contemporary design. Experience
          bespoke fashion tailored exclusively for the discerning individual.
        </p>
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
          {/* Book Consultation Button (Primary) */}
          <button className="flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-xl hover:scale-[1.03] min-w-[200px] cursor-pointer">
            <Briefcase className="w-5 h-5" />
            <span>Book Consultation</span>
          </button>

          {/* View Portfolio Button (Secondary) */}
          <button className="flex items-center justify-center space-x-2 bg-gray-700/80 hover:bg-gray-600/90 border border-white/50 text-white font-semibold py-3 px-8 rounded-full transition duration-300 shadow-xl hover:scale-[1.03] min-w-[200px] cursor-pointer">
            <span>View Portfolio</span>
          </button>
        </div>
        {/* Footer/Bottom Badges */}
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-300">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-yellow-400" />
            <span>Award-Winning Designer</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-yellow-400" />
            <span>Fashion District Studio</span>
          </div>
        </div>
        {/* Scroll Indicator (Chevron Down) */}
        <div className="absolute bottom-4 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
