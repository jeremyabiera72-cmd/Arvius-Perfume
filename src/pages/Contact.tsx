import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-12 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12 mb-12"
        >
          <h1 className="text-4xl font-display uppercase tracking-widest text-[#111111] mb-6">Contact Us</h1>
          <p className="text-gray-500 font-light max-w-lg mx-auto">
            We are here to assist you with your inquiries, order questions, or fragrance consultations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Details & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <h2 className="text-3xl font-display uppercase tracking-wide mb-10">Get In Touch</h2>
            
            <div className="space-y-10 flex-grow">
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-[#F7F7F7] flex items-center justify-center rounded-full mr-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest mb-3">Flagship Boutique</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    123 Luxury Avenue<br />
                    New York, NY 10022<br />
                    United States
                  </p>
                </div>
              </div>
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-[#F7F7F7] flex items-center justify-center rounded-full mr-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest mb-3">Phone</h3>
                  <p className="text-gray-600 font-light leading-relaxed">+1 (555) 123-4567</p>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Mon-Fri, 9am - 6pm EST</p>
                </div>
              </div>
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-[#F7F7F7] flex items-center justify-center rounded-full mr-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest mb-3">Email</h3>
                  <p className="text-gray-600 font-light leading-relaxed">concierge@arviosperfume.com</p>
                </div>
              </div>
            </div>

            {/* Faux Map Area */}
            <div className="bg-[#F7F7F7] w-full h-48 mt-12 flex items-center justify-center border border-gray-100 overflow-hidden relative group">
               <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500"></div>
               <span className="text-gray-400 uppercase tracking-widest text-xs font-semibold z-10">[ Interactive Map Area ]</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#111111] text-white p-10 md:p-14 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

            <h2 className="text-3xl font-display uppercase tracking-wide mb-10">Send a Message</h2>
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-8">
                 <div>
                   <label className="block text-[10px] font-semibold uppercase tracking-widest text-[#888888] mb-3">First Name</label>
                   <input type="text" className="w-full bg-white/5 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/40 transition-colors" />
                 </div>
                 <div>
                   <label className="block text-[10px] font-semibold uppercase tracking-widest text-[#888888] mb-3">Last Name</label>
                   <input type="text" className="w-full bg-white/5 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/40 transition-colors" />
                 </div>
              </div>
              
              <div>
                 <label className="block text-[10px] font-semibold uppercase tracking-widest text-[#888888] mb-3">Email Address</label>
                 <input type="email" className="w-full bg-white/5 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/40 transition-colors" />
              </div>

              <div>
                 <label className="block text-[10px] font-semibold uppercase tracking-widest text-[#888888] mb-3">Inquiry Type</label>
                 <select className="w-full bg-[#1A1A1A] border border-white/10 text-white/90 px-4 py-3.5 focus:outline-none focus:border-white/40 transition-colors appearance-none cursor-pointer">
                   <option>General Question</option>
                   <option>Order Status</option>
                   <option>Fragrance Consultation</option>
                   <option>Press & Media</option>
                 </select>
              </div>

              <div>
                 <label className="block text-[10px] font-semibold uppercase tracking-widest text-[#888888] mb-3">Message</label>
                 <textarea rows={5} className="w-full bg-white/5 border border-white/10 text-white px-4 py-3.5 focus:outline-none focus:border-white/40 transition-colors resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-white text-black px-8 py-4.5 text-xs font-semibold uppercase tracking-widest hover:bg-gray-200 transition-colors mt-4">
                 Send Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
