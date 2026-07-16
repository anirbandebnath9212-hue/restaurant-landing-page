import { motion } from "framer-motion";
import menuData from "../data/menuData";

const Menu = () => {
  return (
    <section
      id="menu"
      className="py-28 bg-black text-white px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[8px] text-[#D4AF37]">
            Signature Menu
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-5">
            Our Popular Dishes
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Carefully crafted by our master chefs using premium ingredients from
            around the world.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {menuData.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="group bg-[#111] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37] duration-500"
            >

              {/* Image */}
              <div className="overflow-hidden relative">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-72 w-full object-cover group-hover:scale-110 duration-700"
                />

                <div className="absolute top-5 right-5 bg-[#D4AF37] text-black px-4 py-2 rounded-full font-bold">
                  {item.price}
                </div>

              </div>

              {/* Content */}
              <div className="p-7">

                <p className="text-[#D4AF37]">
                  {item.rating}
                </p>

                <h3 className="text-2xl font-bold mt-3">
                  {item.name}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>

                <button className="mt-7 border border-[#D4AF37] text-[#D4AF37] px-6 py-3 rounded-full hover:bg-[#D4AF37] hover:text-black duration-300 w-full">
                  Order Now
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Menu;