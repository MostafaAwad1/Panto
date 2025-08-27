import { ArrowRight } from "lucide-react";
import Image from "next/image";
import MaterialImage from "../../public/material.jpg";

const Material = () => {
  return (
    <section className="my-20 flex flex-col md:flex-row w-full">
      {/* النصوص */}
      <div className="flex flex-col w-full md:w-1/2 items-start justify-center text-left space-y-5 p-5 md:ml-20">
        <h3 className="uppercase text-[#f59d50] font-bold text-lg tracking-widest">
          Materials
        </h3>
        <h1 className="text-3xl md:text-5xl font-bold">
          Very serious
          <br /> materials for making
          <br /> furniture
        </h1>
        <p className="text-base md:text-xl text-gray-300">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price.
        </p>
        <p className="mt-5 flex items-center text-[#ffa04d] cursor-pointer hover:text-[#c06516] transition-colors">
          More Info <ArrowRight className="ml-2" />
        </p>
      </div>

      {/* الصورة */}
      <div className="w-full md:w-1/2 p-5 md:m-20">
        <Image
          src={MaterialImage}
          alt="SectionImg"
          className="rounded-3xl md:rounded-l-3xl shadow-md w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default Material;
