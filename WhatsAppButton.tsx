
import { Check, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Package } from '../data/content';
import { cn } from '../utils/cn';
import { Link } from 'react-router-dom';

const ServiceCard = ({ pkg }: { pkg: Package }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "relative p-8 border border-white/10 group overflow-hidden h-full flex flex-col",
        pkg.popular ? "bg-white/5" : "bg-black"
      )}
    >
      {pkg.popular && (
        <div className="absolute top-0 right-0 bg-red-600 text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
          <Star className="w-3 h-3 fill-white" />
          Most Popular
        </div>
      )}

      <div className="mb-10">
        <span className="text-[10px] text-white/40 font-bold tracking-widest uppercase mb-2 block">Premium Package</span>
        <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4 group-hover:text-red-500 transition-colors">
          {pkg.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black text-white tracking-tighter">{pkg.price}</span>
          <span className="text-xs text-white/30 uppercase tracking-widest font-bold">ZAR</span>
        </div>
      </div>

      <div className="flex-grow space-y-4 mb-10">
        {pkg.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
            <span className="text-sm text-white/60 font-light leading-relaxed">{feature}</span>
          </div>
        ))}
      </div>

      <Link
        to="/booking"
        className={cn(
          "w-full py-5 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300",
          pkg.popular 
            ? "bg-white text-black hover:bg-red-600 hover:text-white" 
            : "bg-transparent border border-white/20 text-white hover:bg-white hover:text-black"
        )}
      >
        Select Package
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
