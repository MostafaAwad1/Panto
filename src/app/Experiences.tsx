import { ArrowRight } from "lucide-react";
import Image from "next/image";
import expImg from "../../public/expSection.jpg";

const Experiences = () => {
  return (
    <section className="my-20 flex flex-col md:flex-row w-full">
      {/* الصورة */}
      <div className="w-full md:w-1/2 p-5 md:m-20">
        <Image
          src={expImg}
          alt="SectionImage"
          className="rounded-3xl md:rounded-r-3xl shadow-md w-full h-auto object-cover"
        />
      </div>

      {/* النصوص */}
      <div className="flex flex-col w-full md:w-1/2 items-start justify-center text-left space-y-5 p-5 md:mr-2">
        <h3 className="uppercase text-[#f59d50] font-bold text-lg tracking-widest">
          Experiences
        </h3>
        <h1 className="text-3xl md:text-5xl font-bold">
          We Provide You The
          <br /> Best Experience
        </h1>
        <p className="text-base md:text-xl text-gray-300">
          You don’t have to worry about the result because all of these
          interiors are made by people who are professionals in their fields
          with an elegant and luxurious style and with premium quality
          materials.
        </p>
        <p className="mt-5 flex items-center text-[#ffa04d] cursor-pointer hover:text-[#c06516] transition-colors">
          More Info <ArrowRight className="ml-2" />
        </p>
      </div>
    </section>
  );
};

export default Experiences;
