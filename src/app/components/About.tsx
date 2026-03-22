import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-red-800">About Us</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1750124798991-6fd8a8e0265f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="Restaurant Interior"
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl text-gray-800">
              Where Northern Thai tradition meets modern comfort food
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              At เขยเหนือ North in Law Eatery, we bring the bold, authentic flavors of Northern Thailand
              to life with a contemporary twist. Our name reflects our mission: to introduce you to the
              rich culinary heritage of the North while embracing modern comfort food favorites.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              From traditional Thai curries bursting with aromatic spices to innovative fusion dishes
              like our signature Thai-style burgers, every meal is crafted with fresh, high-quality
              ingredients and a passion for unforgettable taste.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-orange-100 rounded-lg">
                <p className="text-3xl text-red-700 mb-2">100%</p>
                <p className="text-gray-700">Fresh Ingredients</p>
              </div>
              <div className="text-center p-4 bg-orange-100 rounded-lg">
                <p className="text-3xl text-red-700 mb-2">50+</p>
                <p className="text-gray-700">Unique Dishes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
