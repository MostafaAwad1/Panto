import React from "react";
import { Search } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="h-screen bg-fixed bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: "url('/wallpaper.jpg')" }}
    >
      <div className="flex flex-col space-y-6 text-center max-w-4xl">
        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
          Make Your Interior More
          <br />
          Minimalistic & Modern
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light px-2">
          Turn your room with Panto into a lot more minimalist
          <br className="hidden sm:block" /> and modern with ease and speed
        </p>

        {/* Search box */}
        <div className="relative w-full sm:w-96 mx-auto">
          <input
            type="text"
            placeholder="Search Furniture"
            className="w-full border border-gray-400/20 backdrop-blur-xl px-4 pr-12 rounded-full h-12 focus:outline-none focus:ring-2 focus:ring-[#ffa04d] text-white placeholder-gray-400"
          />
          <Search
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 cursor-pointer"
            size={20}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
