
import { motion } from 'framer-motion';
import { ChevronDown, PlayCircle, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Cinematic Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 z-10" />
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80"
          alt="Cinematic Background"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
      </div>

      <div className="relative z-20 text-center max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-red-500 font-bold tracking-[0.3em] uppercase text-xs mb-4">
            Premium Photography & Videography
          </span>
          <h1 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
            NEXAPHASE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              MARKETING
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto mb-10 tracking-wide">
            7 Years of Excellence in Gauteng. Capturing the essence of life's most precious moments with cinematic precision.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="w-full md:w-auto bg-white text-black px-10 py-5 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              Book a Session
            </Link>
            <Link
              to="/gallery"
              className="w-full md:w-auto bg-transparent border border-white/20 text-white px-10 py-5 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
            >
              <PlayCircle className="w-4 h-4" />
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </div>
  );
};

export default Hero;
