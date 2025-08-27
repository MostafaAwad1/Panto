import { FacebookIcon, TwitterIcon, InstagramIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col w-full mt-10 p-10 bg-[#111] text-white">
      {/* المحتوى الأساسي */}
      <div className="flex flex-col md:flex-row justify-between w-full space-y-10 md:space-y-0">
        {/* اليسار */}
        <div className="flex flex-col md:w-1/3">
          <h4 className="font-bold text-2xl mb-5">Panto</h4>
          <p className="text-md text-gray-300">
            The advantage of hiring a workspace with
            <br /> us is that gives you comfortable service
            <br /> and all-around facilities.
          </p>
        </div>

        {/* اليمين */}
        <div className="flex flex-col sm:flex-row md:w-2/3 justify-evenly items-start space-y-8 sm:space-y-0">
          <ul className="space-y-2 text-center sm:text-left">
            <li className="font-bold text-[#ffa04d]">Services</li>
            <li className="cursor-pointer hover:text-[#c06516]">Email Marketing</li>
            <li className="cursor-pointer hover:text-[#c06516]">Campaigns</li>
            <li className="cursor-pointer hover:text-[#c06516]">Branding</li>
          </ul>

          <ul className="space-y-2 text-center sm:text-left">
            <li className="font-bold text-[#ffa04d]">Furniture</li>
            <li className="cursor-pointer hover:text-[#c06516]">Beds</li>
            <li className="cursor-pointer hover:text-[#c06516]">Chair</li>
            <li className="cursor-pointer hover:text-[#c06516]">All</li>
          </ul>

          <ul className="space-y-2 text-center sm:text-left">
            <li className="font-bold text-[#ffa04d]">Follow Us</li>
            <li className="flex justify-center sm:justify-start items-center">
              <FacebookIcon size={20} className="text-blue-600 mr-2" />
              <span className="cursor-pointer hover:text-[#c06516]">Facebook</span>
            </li>
            <li className="flex justify-center sm:justify-start items-center">
              <TwitterIcon size={20} className="text-blue-800 mr-2" />
              <span className="cursor-pointer hover:text-[#c06516]">Twitter</span>
            </li>
            <li className="flex justify-center sm:justify-start items-center">
              <InstagramIcon size={20} className="text-pink-600 mr-2" />
              <span className="cursor-pointer hover:text-[#c06516]">Instagram</span>
            </li>
          </ul>
        </div>
      </div>

      {/* تحت */}
      <div className="mt-10 text-center w-full text-sm text-gray-400">
        Developed with ❤️ by{" "}
        <span className="font-semibold text-white">Mostafa Mahmoud</span>
      </div>
    </footer>
  );
};

export default Footer;
