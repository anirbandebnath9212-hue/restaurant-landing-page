import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-black">
              Lumière <span className="text-[#D4AF37]">Dining</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Experience luxury fine dining where every dish tells a story.
              Crafted with passion and served with elegance.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-[#D4AF37]">Home</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37]">About</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37]">Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF37]">Gallery</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Opening Hours
            </h3>

            <p className="text-gray-400">
              Monday - Sunday
            </p>

            <p className="text-[#D4AF37] mt-2">
              11:00 AM - 11:00 PM
            </p>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Follow Us
            </h3>

            <div className="flex gap-4">

              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
                (Icon, index) => (
                  <div
                    key={index}
                    className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition cursor-pointer"
                  >
                    <Icon />
                  </div>
                )
              )}

            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">
          © 2026 Lumière Dining. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;