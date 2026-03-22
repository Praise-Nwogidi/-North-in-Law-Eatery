import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ImageWithFallback } from './ImageWithFallback';
import { X } from 'lucide-react';

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1675150277436-9c7348972c11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Traditional Thai Feast' },
  { url: 'https://images.unsplash.com/photo-1761315413256-e149b40f577b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Gourmet Burgers' },
  { url: 'https://images.unsplash.com/photo-1543362426-39c5b9067c0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Fresh Cooking' },
  { url: 'https://images.unsplash.com/photo-1750124798991-6fd8a8e0265f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Cozy Interior' },
  { url: 'https://images.unsplash.com/photo-1631030576925-18b2ca443738?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Spicy Northern Curry' },
  { url: 'https://images.unsplash.com/photo-1589047133523-6c254bea9a35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Chef at Work' },
  { url: 'https://images.unsplash.com/photo-1663861622943-d21bb13f414f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Artistic Plating' },
  { url: 'https://images.unsplash.com/photo-1766589221067-36b22278ca52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Fusion Delights' },
  { url: 'https://images.unsplash.com/photo-1771308136920-29baa6f19e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', caption: 'Wok Magic' }
];

export const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<{ url: string; caption: string } | null>(null);

  return (
    <>
      <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl mb-6 text-red-800">Gallery</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">A visual feast of our culinary creations</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {image.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-orange-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-10 h-10" />
          </button>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-5xl w-full"
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-white text-center text-xl mt-4">{selectedImage.caption}</p>
          </motion.div>
        </div>
      )}
    </>
  );
};
