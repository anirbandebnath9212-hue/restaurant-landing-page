import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import testimonialData from "../data/testimonialData";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-[#0b0b0b] py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[8px] text-[#D4AF37]">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold mt-4">
            What Our Guests Say
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Every review reflects our commitment to unforgettable dining experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonialData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.8,
              }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#D4AF37] transition duration-500 hover:-translate-y-3"
            >

              {/* Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-[#D4AF37]"
              />

              {/* Name */}
              <h3 className="text-2xl font-bold text-center mt-6">
                {item.name}
              </h3>

              <p className="text-[#D4AF37] text-center">
                {item.role}
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1 mt-5 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-400 mt-6 leading-8 text-center">
                "{item.review}"
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;