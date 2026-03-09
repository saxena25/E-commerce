import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const brands = [
  'Royal Enfield',
  'KTM',
  'Yamaha',
  'Honda',
  'Kawasaki',
  'BMW',
  'Suzuki',
  'Ducati'
];

const BrandScroll = () => {
  return (
    <div className="py-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Trusted by Riders Worldwide
        </h2>
        <div className="overflow-hidden">
          <motion.div
            className="flex space-x-8"
            animate={{
              x: [-100, -200],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 20,
                  ease: 'linear',
                },
              },
            }}
          >
            {brands.concat(brands).map((brand, index) => (
              <Link
                key={index}
                to={`/brand/${encodeURIComponent(brand)}`}
                className="flex-shrink-0 bg-white dark:bg-gray-700 rounded-lg shadow-md px-6 py-4 text-center min-w-32 hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {brand}
                </span>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BrandScroll;