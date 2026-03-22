import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './ImageWithFallback';

const dishes = [
  {
    name: 'Thai Basil Chicken',
    description: 'Stir-fried chicken with holy basil, chilies, and garlic',
    image: 'https://images.unsplash.com/photo-1706145779556-f2c642db2699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿180'
  },
  {
    name: 'Pad Thai',
    description: 'Classic rice noodles with tamarind sauce, prawns, and peanuts',
    image: 'https://images.unsplash.com/photo-1675150277436-9c7348972c11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿160'
  },
  {
    name: 'Spicy Northern Curry',
    description: 'Rich coconut curry with tender beef and traditional spices',
    image: 'https://images.unsplash.com/photo-1631030576925-18b2ca443738?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿220'
  },
  {
    name: 'Thai-Style Burger',
    description: 'Gourmet beef burger with Thai basil mayo and crispy shallots',
    image: 'https://images.unsplash.com/photo-1770404645621-9828d9b07f2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿280'
  },
  {
    name: 'Creamy Mash with Thai Spices',
    description: 'Smooth mashed potatoes infused with lemongrass and garlic',
    image: 'https://images.unsplash.com/photo-1707270686195-7415251cc9c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿140'
  },
  {
    name: 'Iced Thai Milk Tea',
    description: 'Creamy, sweet, and perfectly spiced traditional Thai tea',
    image: 'https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    price: '฿80'
  }
];

export const FeaturedDishes = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-white to-red-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-red-800">Featured Dishes</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our signature creations blending authentic Thai flavors with modern comfort food
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl text-gray-800">{dish.name}</h3>
                  <span className="text-xl text-orange-600">{dish.price}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{dish.description}</p>
              </div>
              <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Order Now
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
