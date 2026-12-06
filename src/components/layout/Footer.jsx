import { AiFillInstagram, AiFillGoogleSquare } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { RiFacebookBoxFill } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="bg-[#0d0d0f] border-t border-[#1c1c1c] mt-16">
      <div className="max-w-350 mx-auto px-6 md:px-10 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Description */}
          <div className="max-w-100">
            <p className="text-white text-2xl md:text-3xl font-semibold leading-tight">
              Our platform is trusted
              <br className="hidden md:block" />
              by millions & features
              <br className="hidden md:block" />
              best updated movies
              <br className="hidden md:block" />
              all around the world.
            </p>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-between gap-10">
            {/* Navigation */}
            <nav className="flex flex-wrap items-center md:justify-end gap-3 md:gap-4 text-white text-sm md:text-base">
              <a href="#" className="hover:text-[#00925D] transition">
                Home
              </a>
              <span className="text-gray-500">/</span>

              <a href="#" className="hover:text-[#00925D] transition">
                Discover
              </a>
              <span className="text-gray-500">/</span>

              <a href="#" className="hover:text-[#00925D] transition">
                Influence
              </a>
              <span className="text-gray-500">/</span>

              <a href="#" className="hover:text-[#00925D] transition">
                Release
              </a>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center md:justify-end gap-6">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white hover:text-[#00925D] transition"
              >
                <AiFillInstagram size={27} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="text-white hover:text-[#00925D] transition"
              >
                <RiFacebookBoxFill size={27} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="text-white hover:text-[#00925D] transition"
              >
                <FaSquareTwitter size={27} />
              </a>

              <a
                href="#"
                aria-label="Google"
                className="text-white hover:text-[#00925D] transition"
              >
                <AiFillGoogleSquare size={27} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
