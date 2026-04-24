
import { Camera, Mail, Phone, MapPin, Video, Globe, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 group mb-6">
            <Camera className="w-8 h-8 text-white group-hover:text-red-500 transition-colors" />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter text-white uppercase">Nexaphase</span>
              <span className="text-[10px] tracking-widest text-white/50 uppercase leading-none">Marketing</span>
            </div>
          </Link>
          <p className="text-white/40 text-sm leading-relaxed mb-6">
            Award-winning photography and videography based in Gauteng, South Africa. 7 years of visual excellence.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Video className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <LinkIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-white/40 hover:text-white transition-colors text-sm uppercase tracking-wide">Home</Link></li>
            <li><Link to="/gallery" className="text-white/40 hover:text-white transition-colors text-sm uppercase tracking-wide">Portfolio</Link></li>
            <li><Link to="/services" className="text-white/40 hover:text-white transition-colors text-sm uppercase tracking-wide">Services</Link></li>
            <li><Link to="/booking" className="text-white/40 hover:text-white transition-colors text-sm uppercase tracking-wide">Booking</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-white/40 text-sm">
              <Phone className="w-4 h-4 text-red-500" />
              +27 61 426 2628
            </li>
            <li className="flex items-center gap-3 text-white/40 text-sm">
              <Mail className="w-4 h-4 text-red-500" />
              hello@nexaphase.co.za
            </li>
            <li className="flex items-start gap-3 text-white/40 text-sm">
              <MapPin className="w-4 h-4 text-red-500 mt-1" />
              Gauteng, South Africa
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
          <p className="text-white/40 text-sm mb-4 italic">Join our circle for exclusive offers.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-zinc-900 border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-red-500 w-full"
            />
            <button className="bg-white text-black px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/20 text-[10px] uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Nexaphase Marketing. All Rights Reserved.
        </p>
        <p className="text-white/20 text-[10px] uppercase tracking-[0.2em]">
          Developed by AI for Professional Excellence.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
