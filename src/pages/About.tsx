import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import aboutHero from '../assets/images/about_hero_1779250745001.png';
import founder1 from '../assets/images/regenerated_image_1779252551882.jpg';
import founder2 from '../assets/images/regenerated_image_1779252556322.jpg';
import founder3 from '../assets/images/regenerated_image_1779252558125.jpg';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-20"
    >
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 lg:px-8 text-center py-20"
      >
        <h1 className="text-4xl lg:text-5xl font-display uppercase tracking-widest text-[#111111] mb-6">About Arvios</h1>
        <div className="w-16 h-0.5 bg-black mx-auto mb-8"></div>
        <p className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto">
          Born from a passion for uncompromised luxury and timeless elegance. We craft fragrances that serve as an invisible yet unforgettable signature.
        </p>
      </motion.div>

      {/* Image & Text Split */}
      <div className="bg-[#F7F7F7] py-24">
         <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
             >
                <img src={aboutHero} alt="Perfume crafting process" className="w-full h-auto object-cover" />
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="space-y-8"
             >
                <h2 className="text-3xl font-display uppercase tracking-widest">Our Vision</h2>
                <p className="text-gray-600 font-light leading-relaxed">
                  At ARVIOS, we believe that scent is the most powerful accessory. It precedes you when you enter a room and lingers long after you leave. Our vision is to empower individuals to express their unique persona through exquisitely crafted, high-concentration perfumes.
                </p>
                <div className="border-t border-gray-200 pt-8 mt-8">
                  <h3 className="text-xl font-display uppercase tracking-wide mb-4">Sustainably Sourced</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    We source our rare botanicals and precious resins from ethical growers around the world, ensuring that our pursuit of luxury never compromises our respect for the earth.
                  </p>
                </div>
             </motion.div>
           </div>
         </div>
      </div>
      
      {/* Team/Founders */}
      <div className="py-24 mb-10 text-center">
         <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-display uppercase tracking-widest mb-16"
            >
              The Master Perfumers
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-12">
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 0.1 }}
                 className="group cursor-pointer"
               >
                  <div className="aspect-[3/4] mb-6 overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-500 relative">
                     <img src={founder1} alt="Isabella Chen" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" />
                     <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                  </div>
                  <h3 className="text-lg font-display uppercase tracking-wide group-hover:text-gray-600 transition-colors">Isabella Chen</h3>
                  <p className="text-sm text-gray-500 font-light mt-1">Head of Fragrance</p>
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 0.2 }}
                 className="group cursor-pointer"
               >
                  <div className="aspect-[3/4] mb-6 overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-500 relative">
                     <img src={founder2} alt="Arthur Dubois" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" />
                     <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                  </div>
                  <h3 className="text-lg font-display uppercase tracking-wide group-hover:text-gray-600 transition-colors">Arthur Dubois</h3>
                  <p className="text-sm text-gray-500 font-light mt-1">Master Perfumer</p>
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 0.3 }}
                 className="group cursor-pointer"
               >
                  <div className="aspect-[3/4] mb-6 overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-500 relative">
                     <img src={founder3} alt="Elena Rossi" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" />
                     <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                  </div>
                  <h3 className="text-lg font-display uppercase tracking-wide group-hover:text-gray-600 transition-colors">Elena Rossi</h3>
                  <p className="text-sm text-gray-500 font-light mt-1">Sourcing Director</p>
               </motion.div>
            </div>
         </div>
      </div>
    </motion.div>
  );
}
