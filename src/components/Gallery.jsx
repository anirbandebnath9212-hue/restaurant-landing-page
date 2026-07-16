import { motion } from "framer-motion";
import galleryData from "../data/galleryData";

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="bg-black py-28 px-6"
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
            Gallery
          </p>

          <h2 className="text-5xl font-bold mt-4">
            A Feast For Your Eyes
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Every corner of Lumière Dining reflects elegance,
            craftsmanship, and unforgettable culinary experiences.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {galleryData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl cursor-pointer"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">

                <h3 className="text-3xl font-bold text-white">
                  {item.title}
                </h3>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Gallery;