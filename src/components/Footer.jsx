import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">TUFFWIN</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Your ultimate destination for motorcycle accessories. Ride safe, ride stylish.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Home</Link></li>
              <li><Link to="/cart" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Cart</Link></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Riding Gear</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Maintenance</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Luggage</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Protection</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">Newsletter</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Subscribe to get updates on new products and offers.
            </p>
            <form className="flex flex-col sm:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-t-md sm:rounded-l-md sm:rounded-r-none focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-b-md sm:rounded-r-md sm:rounded-l-none hover:bg-blue-700 focus:outline-none"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-300 dark:border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            &copy; 2023 TUFFWIN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;