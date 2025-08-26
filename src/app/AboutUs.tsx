import React from "react";
import { ArrowRight } from "lucide-react";
const AboutUs = () => {
  return (
    <section className="p-20 w-full mt-20 " id="About-Us">
      <div className="flex flex-row w-full">
        <div className="flex flex-col w-1/4">
          <h1 className="text-4xl m-auto font-bold">
            Why
            <br /> Choosing Us
          </h1>
        </div>
        <div className="flex flex-col w-1/4 mr-5">
          <h5 className="font-bold text-xl mb-5 ">Luxury facilities</h5>
          <p className="max-w-lg font-light">
            The advantage of hiring a workspace
            <br /> with us is that givees you comfortable
            <br /> service and all-around facilities.
          </p>
            <p className="mt-5 flex  text-[#ffa04d] cursor-pointer  hover:text-[#c06516] ">
              More Info <ArrowRight className="ml-2" />{" "}
            </p>
        </div>
        <div className="flex flex-col w-1/4">
          <h5 className="font-bold text-xl mb-5 ">Affordable Price</h5>
          <p>
            You can get a workspace of the highst
            <br /> quality at an affordable price and still
            <br /> enjoy the facilities that are oly here.
          </p>
          <p className="mt-5 flex text-[#ffa04d] cursor-pointer  hover:text-[#c06516]">
            More Info <ArrowRight className="ml-2" />{" "}
          </p>
        </div>
        <div className="flex flex-col w-1/4">
          <h5 className="font-bold text-xl mb-5 ">Many Choices</h5>
          <p>
            We provide many unique work space
            <br /> choices so that you can choose the
            <br />
            workspace to your liking.
          </p>
          <p className="mt-5 flex text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
            More Info <ArrowRight className="ml-2" />{" "}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
