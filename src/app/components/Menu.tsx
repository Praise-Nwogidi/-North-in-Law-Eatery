import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';

const menuCategories = {
  'Thai Classics': [
    { name: 'Green Curry', price: '฿200', description: 'Aromatic green curry with chicken or vegetables' },
    { name: 'Tom Yum Soup', price: '฿180', description: 'Spicy and sour soup with prawns and mushrooms' },
    { name: 'Massaman Curry', price: '฿220', description: 'Rich peanut curry with tender beef' },
    { name: 'Som Tam', price: '฿120', description: 'Spicy green papaya salad with peanuts' },
    { name: 'Khao Soi', price: '฿190', description: 'Northern Thai curry noodle soup' },
  ],
  'Fusion Specials': [
    { name: 'Thai Basil Burger', price: '฿280', description: 'Beef burger with Thai basil aioli and crispy shallots' },
    { name: 'Lemongrass Chicken Sandwich', price: '฿240', description: 'Grilled chicken with lemongrass mayo' },
    { name: 'Spicy Mash Bowl', price: '฿160', description: 'Creamy mash with chili-lime topping' },
    { name: 'Thai-Style Mac & Cheese', price: '฿200', description: 'Creamy pasta with Thai curry spices' },
  ],
  'Burgers & Comfort Meals': [
    { name: 'Classic Beef Burger', price: '฿260', description: 'Juicy beef patty with cheddar and special sauce' },
    { name: 'Chicken Schnitzel', price: '฿240', description: 'Crispy chicken with garlic butter' },
    { name: 'Fish & Chips', price: '฿280', description: 'Beer-battered fish with homemade tartar sauce' },
    { name: 'Loaded Fries', price: '฿150', description: 'Crispy fries topped with cheese and bacon' },
  ],
  'Drinks & Desserts': [
    { name: 'Thai Iced Tea', price: '฿80', description: 'Sweet and creamy traditional Thai tea' },
    { name: 'Mango Sticky Rice', price: '฿140', description: 'Sweet coconut rice with fresh mango' },
    { name: 'Coconut Ice Cream', price: '฿100', description: 'Homemade coconut ice cream' },
    { name: 'Thai Iced Coffee', price: '฿90', description: 'Strong coffee with condensed milk' },
  ]
};

export const Menu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('Thai Classics');

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-red-50 to-amber-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-red-800">Full Menu</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(menuCategories).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {menuCategories[activeCategory as keyof typeof menuCategories].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl text-gray-800 group-hover:text-red-700 transition-colors">
                  {item.name}
                </h3>
                <span className="text-xl text-orange-600">{item.price}</span>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
