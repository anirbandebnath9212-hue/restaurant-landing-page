import hero from "../assets/images/hero.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <motion.img
        src={hero}
        alt="Luxury Restaurant"
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto -mt-16">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="uppercase tracking-[8px] text-[#D4AF37] text-sm md:text-base mb-6"
        >
          Luxury Fine Dining
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="font-extrabold leading-[1.05] text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Experience
          <br />
          <span className="text-[#D4AF37]">
            Extraordinary Taste
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 max-w-2xl mx-auto text-gray-300 text-lg leading-8"
        >
          Every dish is crafted with passion, elegance, and unforgettable
          flavour. Experience luxury dining where every meal becomes a memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.8,
            duration: 0.6,
          }}
          className="mt-12 flex justify-center gap-6 flex-wrap"
        >
          <button className="px-10 py-4 rounded-full bg-[#D4AF37] text-black font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(212,175,55,.55)]">
            Reserve Table
          </button>

          <button className="px-10 py-4 rounded-full border border-[#D4AF37] text-white text-lg transition-all duration-300 hover:bg-[#D4AF37] hover:text-black">
            Explore Menu
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#D4AF37] text-4xl"
      >
        ↓
      </motion.div>
    </section>
  );
};

export default Hero;