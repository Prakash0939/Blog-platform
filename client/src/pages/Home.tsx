import { motion } from 'framer-motion';
import Hero3D from '../components/3D/Hero3D';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Hero3D />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="flex flex-col items-center justify-center min-h-[70vh] text-center relative z-10"
      >
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter drop-shadow-lg">
          <span className="block text-white">Next-Gen</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary drop-shadow-sm">
            Blogging
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          Experience the future of content creation with immersive 3D interfaces, 
          premium glassmorphism, and lightning-fast performance.
        </p>
        
        <div className="flex gap-4">
          <Link to="/create" className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-blue-600 transition-all shadow-lg hover:shadow-primary/30 transform hover:-translate-y-1">
            Get Started
          </Link>
          <Link to="/feed" className="px-8 py-4 bg-white/10 dark:bg-black/40 backdrop-blur-md text-white rounded-full font-semibold hover:bg-white/20 transition-all border border-white/20 shadow-lg transform hover:-translate-y-1">
            Explore Posts
          </Link>
        </div>
      </motion.div>
    </>
  );
};

export default Home;
