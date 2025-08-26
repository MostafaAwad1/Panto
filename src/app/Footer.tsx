import { FacebookIcon, TwitterIcon, InstagramIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col w-full mt-10 p-10">
      <div className="flex flex-row justify-evenly w-full">
        {/* اليسار */}
        <div className="flex flex-col w-1/4 ml-20 ">
          <h4 className="font-bold text-2xl mb-5">Panto</h4>
          <p className="text-md">
            The advantage of hiring a workspace with
            <br /> us is that gives you comfortable service
            <br /> and all-around facilities.
          </p>
        </div>

        {/* اليمين */}
        <div className="flex flex-row w-3/4 justify-evenly items-start">
          <ul className="space-y-2">
            <li className="font-bold text-[#ffa04d]">Services</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">Email Marketing</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">Campaigns</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">Branding</li>
          </ul>

          <ul className="space-y-2">
            <li className="font-bold text-[#ffa04d]">Furniture</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">Beds</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">Chair</li>
            <li className=" cursor-pointer  hover:text-[#c06516] ">All</li>
          </ul>

          <ul className="space-y-2">
            <li className="ml-2 font-bold text-[#ffa04d]">Follow Us</li>
            <li className="flex  ">
              <FacebookIcon size={20} className="text-blue-600 mr-2" />
              <span className=" cursor-pointer  hover:text-[#c06516] ">Facebook</span>
            </li>
            <li className="flex">
              <TwitterIcon size={20} className="text-blue-800 mr-2 " />
              <span className=" cursor-pointer  hover:text-[#c06516] ">Twitter</span>
            </li>
            <li className="flex ">
              <InstagramIcon size={20} className="text-pink-600 mr-2 " />
              <span className=" cursor-pointer  hover:text-[#c06516] ">Instagram</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 text-center w-full text-sm text-gray-300">
        Developed with ❤️ by <span className="font-semibold">Mostafa Mahmoud</span>
      </div>
    </footer>
  );
};

export default Footer;
