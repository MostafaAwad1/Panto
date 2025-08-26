import Image from "next/image";
import NavBar from "./NavBar";
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import BestProduct from "./BestProduct";
import Experiences from "./Experiences";
import Material from "./Material";
import CustomerFeedback from "./CusFeedBack";
import Footer from "./Footer";
export default function Home() {
  return (
    <>
    <NavBar/>
    <Hero/>
    <AboutUs/>
    <BestProduct/>
    <Experiences/>
    <Material/>
    <CustomerFeedback/>
    <Footer/>
    </>
  );
}
