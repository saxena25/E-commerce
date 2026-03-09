import { motion } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import BrandScroll from '../components/BrandScroll';
import CategoryGrid from '../components/CategoryGrid';
import ProductGrid from '../components/ProductGrid';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSlider />
      <BrandScroll />
      <CategoryGrid />
      <ProductGrid />
    </motion.div>
  );
};

export default Home;