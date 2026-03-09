import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Luggage',
    image: 'https://via.placeholder.com/300x200?text=Luggage',
    description: 'Carry your essentials with style'
  },
  {
    name: 'Bike Covers',
    image: 'https://via.placeholder.com/300x200?text=Bike+Covers',
    description: 'Protect your bike from elements'
  },
  {
    name: 'Paddock Stands',
    image: 'https://via.placeholder.com/300x200?text=Paddock+Stands',
    description: 'Easy maintenance and storage'
  },
  {
    name: 'Riding Gear',
    image: 'https://via.placeholder.com/300x200?text=Riding+Gear',
    description: 'Safety and comfort on the road'
  }
];

const CategoryGrid = () => {
  return (
    <div className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;