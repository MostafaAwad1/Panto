import {ArrowRight} from "lucide-react"
import Image from "next/image";
import expImg from "../../public/expSection.jpg"
const Experiences = () => {
  return (
    <section className="my-20  flex flex-row w-full ">
        <div className="w-1/2 m-20 ">
            <Image src={expImg} alt="SectionImage" className="rounded-r-3xl shadow-md" />
        </div>
      <div className="flex flex-col w-1/2 items-start justify-center text-left space-y-5 mr-2 ">
        <h3 className="uppercase text-[#f59d50] font-bold text-lg tracking-widest"> Experiences</h3>
        <h1 className="text-5xl font-bold">
          We Provide You The
          <br /> Best Experience
        </h1>
        <p className="text-xl">
          You don’t have to worry about the result because all of these<br/>
          interiors are made by people who are professionals in their fields<br/>
          with an elegant and lucurious style and with premium quality materials
        </p>
        <p className="mt-5 flex  text-[#ffa04d] cursor-pointer  hover:text-[#c06516] ">
          More Info <ArrowRight className="ml-2" />{" "}
        </p>
      </div>
    </section>
  );
};

export default Experiences;
