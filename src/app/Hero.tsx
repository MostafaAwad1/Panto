import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";
const Hero = () => {
  return (
    <section
      className="h-screen bg-fixed bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/wallpaper.jpg')" }}
    >
      <div className="flex flex-col space-y-5 text-center">
        <h1 className="text-7xl font-bold  text-white">
          Make Your Interior More
          <br />
          Minimalistic & Modern
        </h1>
        <p className="text-xl p-2 text-gray-300 font-light">
          Turn your room with panto into a lot more minimalist
          <br /> and modern with ease and speed
        </p>
         <div className="relative w-80 m-auto">
      <input
        type="text"
        placeholder="Search Furniture"
        className="w-full border backdrop-blur-xl px-4 pr-12 rounded-full h-12 focus:outline-[#F2D6BD] text-white"
      />
      <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 cursor-pointer" size={20} />
    </div>
        
      </div>
    </section>
  );
};

export default Hero;
