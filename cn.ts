
import BentoGallery from '../components/BentoGallery';
import { motion } from 'framer-motion';

const Gallery = () => {
  return (
    <main className="bg-black pt-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <header className="mb-2">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-500 font-bold tracking-[0.3em] uppercase text-xs block mb-4"
          >
            Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none"
          >
            Visual <br />Archive
          </motion.h1>
        </header>
      </div>
      <BentoGallery />
    </main>
  );
};

export default Gallery;
