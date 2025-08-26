import { ArrowRight } from "lucide-react";
import Image from "next/image";
import MaterialImage from "../../public/material.jpg"
const Material = () => {
  return (
    <section className="my-20  flex flex-row w-full ">
      <div className="flex flex-col w-1/2 items-start justify-center text-left space-y-5 ml-20 ">
        <h3 className="uppercase text-[#f59d50] font-bold text-lg tracking-widest">
          {" "}
          Materials
        </h3>
        <h1 className="text-5xl font-bold">
          Very serious
          <br /> materials for making
          <br /> furniture
        </h1>
        <p className="text-xl">
          Because panto was very serious about designing furniture for our<br/>
          environment, using a very expensive and famous capital but at a<br/>
          relatively low price
        </p>
        <p className="mt-5 flex  text-[#ffa04d] cursor-pointer  hover:text-[#c06516] ">
          More Info <ArrowRight className="ml-2" />{" "}
        </p>
      </div>
      <div className="w-1/2 m-20 ">
    <Image src={MaterialImage} alt="SectionImg" className="rounded-l-3xl"/>
      </div>
    </section>
  );
};

export default Material;
