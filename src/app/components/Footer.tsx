import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-3xl mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              เขยเหนือ
            </h3>
            <p className="text-xl mb-4 text-orange-300">North in Law Eatery</p>
            <p className="text-gray-400 leading-relaxed">
              Bold flavors, fresh ingredients, unforgettable taste.
            </p>
          </div>

          <div>
            <h4 className="text-xl mb-4 text-orange-400">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Menu</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Gallery</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl mb-4 text-orange-400">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Nimman Road, Chiang Mai</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+66 (0) 53-123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>hello@northinlaw.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl mb-4 text-orange-400">Opening Hours</h4>
            <p className="text-gray-400 mb-2">Monday - Sunday</p>
            <p className="text-white mb-4">11:00 AM - 10:00 PM</p>
            <div className="flex gap-3">
              <a href="#" className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2026 เขยเหนือ North in Law Eatery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
