
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="flex justify-center mb-8">
          <Quote className="w-12 h-12 text-red-600 opacity-50" />
        </div>

        <div className="h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(TESTIMONIALS[index].stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-red-600 text-red-600" />
                ))}
              </div>
              <p className="text-2xl md:text-3xl font-light text-white italic leading-relaxed">
                "{TESTIMONIALS[index].text}"
              </p>
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-widest">{TESTIMONIALS[index].name}</h4>
                <p className="text-sm text-red-500 font-bold uppercase tracking-widest">{TESTIMONIALS[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button onClick={prev} className="p-4 border border-white/10 text-white hover:bg-white/5 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={next} className="p-4 border border-white/10 text-white hover:bg-white/5 transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
