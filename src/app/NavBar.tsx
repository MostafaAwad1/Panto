'use client'
import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCartIcon, Menu, X } from "lucide-react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="fixed top-0 left-0 w-full z-50 bg-[#1E1E1E]/20 backdrop-blur-sm text-white">
      <div className="flex justify-between items-center px-5 md:px-20 py-4">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold cursor-pointer hover:text-[#ffa04d]">
          <a href="#">Panto</a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-10 text-lg">
          <a href="#" className="hover:text-[#ffa04d]">Furniture</a>
          <a href="#" className="hover:text-[#ffa04d]">Shop</a>
          <a href="#About-Us" className="hover:text-[#ffa04d]">About Us</a>
          <a href="#" className="hover:text-[#ffa04d]">Contact</a>
        </div>

        {/* Cart + Menu */}
        <div className="flex items-center space-x-4">
          <Link href="/cart">
            <ShoppingCartIcon size={28} className="cursor-pointer hover:text-[#ffa04d]" />
          </Link>
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28}/> : <Menu size={28}/>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="flex flex-col items-center space-y-5 py-5 bg-[#1E1E1E]/90 text-lg md:hidden">
          <a href="#" className="hover:text-[#ffa04d]" onClick={() => setIsOpen(false)}>Furniture</a>
          <a href="#" className="hover:text-[#ffa04d]" onClick={() => setIsOpen(false)}>Shop</a>
          <a href="#About-Us" className="hover:text-[#ffa04d]" onClick={() => setIsOpen(false)}>About Us</a>
          <a href="#" className="hover:text-[#ffa04d]" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </section>
  );
};

export default NavBar;
