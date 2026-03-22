import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, User } from 'lucide-react';

export const OrderReservation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<'order' | 'reserve'>('order');

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-red-800">Order & Reservations</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
        </motion.div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('order')}
            className={`px-8 py-4 rounded-full transition-all duration-300 ${
              activeTab === 'order'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Order Online
          </button>
          <button
            onClick={() => setActiveTab('reserve')}
            className={`px-8 py-4 rounded-full transition-all duration-300 ${
              activeTab === 'reserve'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Reserve a Table
          </button>
        </div>

        {activeTab === 'order' ? (
          <motion.div
            key="order"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-3xl text-gray-800 mb-6 text-center">Order Your Favorites</h3>
              <p className="text-gray-600 text-center mb-8">
                Order through our delivery partners for fast, convenient service
              </p>
              <div className="grid grid-cols-2 gap-6">
                <button className="bg-gradient-to-r from-green-500 to-green-600 text-white py-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <p className="text-2xl mb-2">🍔</p>
                  <p>Grab Food</p>
                </button>
                <button className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-6 rounded-xl hover:from-pink-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <p className="text-2xl mb-2">🛵</p>
                  <p>Food Panda</p>
                </button>
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-6 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <p className="text-2xl mb-2">📱</p>
                  <p>Line Man</p>
                </button>
                <button className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-6 rounded-xl hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <p className="text-2xl mb-2">📞</p>
                  <p>Call Direct</p>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reserve"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-3xl text-gray-800 mb-6 text-center">Reserve Your Table</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <User className="w-5 h-5" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Phone className="w-5 h-5" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="Your phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <Mail className="w-5 h-5" />
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Calendar className="w-5 h-5" />
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Clock className="w-5 h-5" />
                      Time
                    </label>
                    <input
                      type="time"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Users className="w-5 h-5" />
                      Guests
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 mb-2 block">Special Requests</label>
                  <textarea
                    placeholder="Any special requests or dietary requirements?"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Confirm Reservation
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
