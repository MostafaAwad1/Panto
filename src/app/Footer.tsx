import { FacebookIcon, TwitterIcon, InstagramIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col w-full mt-10 p-10 bg-[#111] text-white">
      {/* المحتوى الأساسي */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-10">
        {/* اليسار */}
        <div className="flex flex-col md:w-1/3">
          <h4 className="font-bold text-2xl mb-5">Panto</h4>
          <p className="text-md text-gray-300 leading-relaxed">
            The advantage of hiring a workspace with
            <br /> us is that gives you comfortable service
            <br /> and all-around facilities.
          </p>
        </div>

        {/* اليمين - الأقسام جنب بعض */}
        <div className="flex flex-wrap md:flex-nowrap md:w-2/3 justify-between gap-10">
          <ul className="space-y-2 min-w-[120px]">
            <li className="font-bold text-[#ffa04d]">Services</li>
            <li className="cursor-pointer hover:text-[#c06516]">Email Marketing</li>
            <li className="cursor-pointer hover:text-[#c06516]">Campaigns</li>
            <li className="cursor-pointer hover:text-[#c06516]">Branding</li>
          </ul>

          <ul className="space-y-2 min-w-[120px]">
            <li className="font-bold text-[#ffa04d]">Furniture</li>
            <li className="cursor-pointer hover:text-[#c06516]">Beds</li>
            <li className="cursor-pointer hover:text-[#c06516]">Chair</li>
            <li className="cursor-pointer hover:text-[#c06516]">All</li>
          </ul>

          <ul className="space-y-2 min-w-[120px]">
            <li className="font-bold text-[#ffa04d]">Follow Us</li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-[#c06516]">
              <FacebookIcon size={20} className="text-blue-600" />
              <span>Facebook</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-[#c06516]">
              <TwitterIcon size={20} className="text-blue-400" />
              <span>Twitter</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-[#c06516]">
              <InstagramIcon size={20} className="text-pink-600" />
              <span>Instagram</span>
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
