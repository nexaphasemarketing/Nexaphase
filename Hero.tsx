
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { PORTFOLIO_ITEMS } from '../data/content';
import { useState } from 'react';

const BentoGallery = ({ limit }: { limit?: number }) => {
  const [filter, setFilter] = useState('All');
  const displayItems = limit ? PORTFOLIO_ITEMS.slice(0, limit) : PORTFOLIO_ITEMS;
  
  const filteredItems = filter === 'All' 
    ? displayItems 
    : displayItems.filter(item => item.type === filter || item.category === filter);

  const filters = ['All', 'Photography', 'Videography', 'AI Content'];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-red-500 font-bold tracking-widest uppercase text-xs">The Collection</span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase mt-2">Captured Moments</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                  filter === f 
                    ? "bg-white text-black" 
                    : "bg-transparent text-white/50 border border-white/10 hover:border-white/30"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[800px]">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "relative group overflow-hidden bg-white/5",
                index === 0 && "md:col-span-2 md:row-span-2",
                index === 1 && "md:col-span-1 md:row-span-1",
                index === 2 && "md:col-span-1 md:row-span-2",
                index === 5 && "md:col-span-2 md:row-span-1"
              )}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                <span className="text-xs text-red-500 font-bold tracking-widest uppercase mb-1">{item.category}</span>
                <h3 className="text-white text-lg font-bold tracking-tight">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGallery;
