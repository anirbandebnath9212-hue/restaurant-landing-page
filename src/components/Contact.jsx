import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[8px] text-[#D4AF37]">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Reserve Your Table
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            We would love to welcome you for an unforgettable dining
            experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="flex items-start gap-5">
              <FaMapMarkerAlt className="text-[#D4AF37] text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold">Address</h3>
                <p className="text-gray-400 mt-2">
                  India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FaPhoneAlt className="text-[#D4AF37] text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold">Phone</h3>
                <p className="text-gray-400 mt-2">
                  +91 9366693307
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FaEnvelope className="text-[#D4AF37] text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold">Email</h3>
                <p className="text-gray-400 mt-2">
                  anirbandebnath9212@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FaClock className="text-[#D4AF37] text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold">Opening Hours</h3>
                <p className="text-gray-400 mt-2">
                  Mon - Sun
                  <br />
                  11:00 AM - 11:00 PM
                </p>
              </div>
            </div>

          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="bg-[#111] rounded-3xl p-10 border border-white/10"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#1a1a1a] rounded-xl p-4 mb-5 outline-none border border-transparent focus:border-[#D4AF37]"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#1a1a1a] rounded-xl p-4 mb-5 outline-none border border-transparent focus:border-[#D4AF37]"
            />

            <div className="grid grid-cols-2 gap-5">

              <input
                type="date"
                className="bg-[#1a1a1a] rounded-xl p-4 outline-none border border-transparent focus:border-[#D4AF37]"
              />

              <input
                type="number"
                placeholder="Guests"
                className="bg-[#1a1a1a] rounded-xl p-4 outline-none border border-transparent focus:border-[#D4AF37]"
              />

            </div>

              <textarea
            placeholder="Special Request (Max 200 characters)"
            maxLength={200}
            rows={5}
            className="w-full bg-[#1a1a1a] border border-[#D4AF37] rounded-2xl p-4 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-[#D4AF37]"
          ></textarea>

            <button
              className="mt-8 w-full bg-[#D4AF37] text-black py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Reserve Table
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;