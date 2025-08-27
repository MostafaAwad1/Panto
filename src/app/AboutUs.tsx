import React from "react";
import { ArrowRight } from "lucide-react";

const AboutUs = () => {
  return (
    <section className="px-6 md:px-20 py-20 w-full mt-20" id="About-Us">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Title */}
        <div className="flex flex-col items-start sm:items-center lg:items-start">
          <h1 className="text-3xl md:text-4xl font-bold">
            Why
            <br /> Choosing Us
          </h1>
        </div>

        {/* Card 1 */}
        <div className="flex flex-col">
          <h5 className="font-bold text-xl mb-5">Luxury Facilities</h5>
          <p className="text-gray-300 font-light">
            The advantage of hiring a workspace
            with us is that it gives you comfortable
            service and all-around facilities.
          </p>
          <p className="mt-5 flex items-center text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
            More Info <ArrowRight className="ml-2" />
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col">
          <h5 className="font-bold text-xl mb-5">Affordable Price</h5>
          <p className="text-gray-300 font-light">
            You can get a workspace of the highest
            quality at an affordable price and still
            enjoy the facilities that are only here.
          </p>
          <p className="mt-5 flex items-center text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
            More Info <ArrowRight className="ml-2" />
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col">
          <h5 className="font-bold text-xl mb-5">Many Choices</h5>
          <p className="text-gray-300 font-light">
            We provide many unique workspace
            choices so that you can choose the
            workspace to your liking.
          </p>
          <p className="mt-5 flex items-center text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
            More Info <ArrowRight className="ml-2" />
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
