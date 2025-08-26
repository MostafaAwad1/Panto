import React from "react";
import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";
const NavBar = () => {
  return (
    <section className=" fixed top-0 left-0 w-full z-50 flex justify-between items-center p-5 bg-[#1E1E1E]/20 backdrop-blur-sm text-white ">
      <div className="ml-20 text-3xl bg-transparent">
        <a className="hover:text-[#ffa04d] cursor-pointer font-bold" href="#">Panto</a>
      </div>
      <div className="space-x-20 m-auto text-xl bg-transparent ">
        <a href="#" className="hover:text-[#ffa04d]">
          Furniture
        </a>
        <a href="#" className="hover:text-[#ffa04d]">
          Shop
        </a>
        <a href="#About-Us" className="hover:text-[#ffa04d]">
          About Us
        </a>
        <a href="#" className="hover:text-[#ffa04d]">
          Contact
        </a>
      </div>
      <Link href="/cart">
      <ShoppingCartIcon size={30} className="mr-3 cursor-pointer hover:text-[#ffa04d]"/>
      </Link>
    </section>
  );
};

export default NavBar;
