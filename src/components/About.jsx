import about from "../assets/images/about.jpg";
import { motion } from "framer-motion";
import { FaAward, FaUtensils, FaUsers } from "react-icons/fa";

const stats = [
  {
    icon: <FaAward />,
    number: "25+",
    title: "Awards",
  },
  {
    icon: <FaUtensils />,
    number: "120+",
    title: "Dishes",
  },
  {
    icon: <FaUsers />,
    number: "50K+",
    title: "Guests",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0b0b0b] py-28 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src={about}
            alt="Luxury Restaurant"
            className="w-full h-[620px] object-cover rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,.45)]"
          />

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute -bottom-10 -right-10 bg-[#D4AF37] text-black rounded-3xl px-10 py-8 shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <h2 className="text-5xl font-black">
              25+
            </h2>

            <p className="mt-2 font-semibold text-lg">
              Years Experience
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Our Story
          </p>

          <div className="w-20 h-1 bg-[#D4AF37] rounded-full mt-4 mb-8"></div>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Fine Dining Crafted
            <br />
            With Passion
          </h2>

          <p className="text-gray-400 mt-10 leading-8 text-lg">
            Since 1998, Lumière Dining has been creating unforgettable culinary
            experiences. Every ingredient is carefully selected, every dish is
            crafted with precision, and every guest is treated like family.

            <br />
            <br />

            Our chefs combine tradition with innovation to create dishes that
            celebrate flavour, elegance, and unforgettable moments.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-14">

            {stats.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="
                  bg-[#111]
                  border
                  border-white/10
                  rounded-2xl
                  p-6
                  text-center
                  transition-all
                  duration-300
                  hover:border-[#D4AF37]
                  hover:shadow-[0_0_20px_rgba(212,175,55,.15)]
                "
              >
                <div className="text-[#D4AF37] text-4xl flex justify-center">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold mt-5">
                  {item.number}
                </h3>

                <p className="text-gray-400 mt-2">
                  {item.title}
                </p>
              </motion.div>
            ))}

          </div>

          {/* Button */}
          <button
            className="
            mt-14
            bg-[#D4AF37]
            text-black
            px-9
            py-4
            rounded-full
            font-semibold
            text-lg
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_30px_rgba(212,175,55,.5)]
            "
          >
            Learn More
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default About;