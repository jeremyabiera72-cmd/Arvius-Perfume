import { motion } from 'motion/react';
import storyHero from '../assets/images/story_hero_1779250765381.png';
import aboutHero from '../assets/images/about_hero_1779250745001.png';
import ingredientsImg from '../assets/images/ingredients_1779250782792.png';

export default function Story() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen"
    >
      {/* Hero */}
      <div className="relative h-[60vh] bg-black flex items-center justify-center">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={storyHero} 
          alt="Our Story Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-4xl md:text-6xl font-display uppercase tracking-widest mb-4">Our Story</h1>
          <p className="text-lg font-light tracking-wide max-w-xl mx-auto opacity-80">A legacy of uncompromising craftsmanship.</p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        
        <div className="space-y-24">
          {/* Section 1 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
             >
               <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">The Beginning - 1994</h2>
               <h3 className="text-3xl font-display uppercase tracking-wide mb-6">A Vision In Grasse</h3>
               <p className="text-gray-600 font-light leading-relaxed">
                 ARVIOS was born in the historic hills of Grasse, France. Our founder sought to create fragrances that broke away from commercial trends, returning to the ancient art of perfumery. Utilizing only pure extracts and avoiding synthetic shortcuts, the first signature scent was formulated in a small atelier.
               </p>
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="bg-[#F7F7F7] aspect-square p-4"
             >
                <img src={aboutHero} alt="Grasse hills" className="w-full h-full object-cover" />
             </motion.div>
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="order-2 md:order-1 bg-[#F7F7F7] aspect-square p-4"
             >
                <img src={ingredientsImg} alt="Ingredients" className="w-full h-full object-cover" />
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.7 }}
               className="order-1 md:order-2"
             >
               <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">The Process</h2>
               <h3 className="text-3xl font-display uppercase tracking-wide mb-6">Slow Perfumery</h3>
               <p className="text-gray-600 font-light leading-relaxed">
                 We believe true luxury takes time. Our maceration process lasts up to six months, allowing the raw materials to marry perfectly before bottling. Each batch is inherently unique, a reflection of the harvest season and the natural origins of the botanicals.
               </p>
             </motion.div>
          </div>

          {/* Section 3 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto pt-12 border-t border-gray-100"
          >
             <span className="text-4xl font-serif italic mb-6 block text-gray-300">"</span>
             <h3 className="text-2xl md:text-3xl font-display uppercase tracking-widest mb-6 leading-relaxed">
                Perfume is the unseen, unforgettable, ultimate accessory of fashion.
             </h3>
             <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">Coco Chanel</p>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
