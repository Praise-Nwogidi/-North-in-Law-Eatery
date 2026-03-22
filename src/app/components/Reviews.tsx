import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Somchai P.',
    rating: 5,
    text: 'The best Thai food in town! The Khao Soi reminds me of home in Chiang Mai. The fusion burgers are surprisingly delicious too!',
    date: 'March 2026'
  },
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Absolutely love this place! The atmosphere is vibrant and cozy. The Thai basil burger is a must-try - never tasted anything like it!',
    date: 'March 2026'
  },
  {
    name: 'David L.',
    rating: 5,
    text: 'Outstanding! Fresh ingredients, bold flavors, and perfect spice levels. The staff is friendly and the decor is beautiful.',
    date: 'February 2026'
  },
  {
    name: 'Nong P.',
    rating: 5,
    text: 'Finally, authentic Northern Thai cuisine! The Massaman curry is perfection. Great balance of traditional and modern dishes.',
    date: 'February 2026'
  },
  {
    name: 'Emma T.',
    rating: 5,
    text: 'My new favorite restaurant! The fusion concept works brilliantly. Amazing food, great service, beautiful presentation.',
    date: 'January 2026'
  },
  {
    name: 'Michael K.',
    rating: 5,
    text: 'Incredible experience! The Tom Yum soup is the best I have ever had. The Thai iced tea is the perfect complement.',
    date: 'January 2026'
  }
];

export const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-red-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-red-800">Customer Reviews</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600">Hear what our customers have to say</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed">"{review.text}"</p>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <p className="text-gray-800">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-red-100 px-8 py-4 rounded-full">
            <Star className="w-8 h-8 fill-orange-500 text-orange-500" />
            <div className="text-left">
              <p className="text-3xl text-red-800">4.9/5.0</p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
