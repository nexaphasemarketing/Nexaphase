
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Clock } from 'lucide-react';
import { useState } from 'react';

const Booking = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate Formspree/EmailJS integration
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="bg-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-red-500 font-bold tracking-[0.3em] uppercase text-xs block mb-4">Reservation</span>
            <h1 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-12">
              Book Your <br />Session
            </h1>
            
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Office Location</h4>
                  <p className="text-white/40 text-sm">Gauteng, South Africa</p>
                  <p className="text-white/40 text-sm italic">Available for travel nationwide.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Direct Contact</h4>
                  <p className="text-white/40 text-sm">+27 61 426 2628</p>
                  <p className="text-white/40 text-sm">hello@nexaphase.co.za</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Studio Hours</h4>
                  <p className="text-white/40 text-sm">Mon — Sat: 08:00 - 18:00</p>
                  <p className="text-white/40 text-sm">Sun: By Appointment</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-white/10 p-8 md:p-12 relative">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-2">Message Received</h3>
                <p className="text-white/60 max-w-xs">Our team will review your inquiry and get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="JOHN DOE"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                      placeholder="JOHN@EXAMPLE.COM"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                    placeholder="+27 00 000 0000"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Service Interest</label>
                  <select className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-600 transition-colors appearance-none">
                    <option>Portrait / Lifestyle</option>
                    <option>Events / Birthday</option>
                    <option>Maternity</option>
                    <option>Wedding</option>
                    <option>AI Content</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-white text-black py-5 text-sm font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Confirm Booking
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Booking;
