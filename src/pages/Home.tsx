import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Droplet, Shield, Clock, Leaf, Star, Sparkles, Heart, Zap, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import heroImg from '../assets/images/hero_perfume_1779250624036.png';
import prod1 from '../assets/images/product_velvet_rose_1779250646497.png';
import prod2 from '../assets/images/product_noir_ancien_1779250662433.png';
import prod3 from '../assets/images/product_blanc_citron_1779250680277.png';
import prod4 from '../assets/images/product_oud_mystique_1779250718689.png';

const FEATURED_PRODUCTS = [
  { id: '1', name: 'Velvet Rose', description: 'Woody & Floral', price: '$240', imageUrl: prod1 },
  { id: '2', name: 'Noir Ancien', description: 'Spicy & Amber', price: '$285', imageUrl: prod2 },
  { id: '3', name: 'Blanc Citron', description: 'Fresh & Citrus', price: '$195', imageUrl: prod3 },
  { id: '4', name: 'Oud Mystique', description: 'Rich & Earthy', price: '$310', imageUrl: prod4 },
];

const HERO_SLIDES = [
  {
    title1: "Discover the",
    title2: "Essence of Luxury",
    subtitle: "Elevate your presence with our signature fragrances. Handcrafted uncompromisingly with the world's most exquisite ingredients to leave a timeless impression.",
    image: heroImg
  },
  {
    title1: "Embrace the",
    title2: "Midnight Garden",
    subtitle: "A harmonious blend of dark Damask rose and smoky oud wood. Velvet Rose is an intoxicating, gender-neutral fragrance that evokes deep mystery.",
    image: prod1
  },
  {
    title1: "Experience",
    title2: "Spicy Elegance",
    subtitle: "A sophisticated combination of spicy nuances and warm amber. Noir Ancien brings an air of elegance and depth to every evening statement.",
    image: prod2
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col min-h-screen"
    >
      
      {/* 1. Hero Section - Aligned with Wireframe top */}
      <section className="relative bg-[#F7F7F7] overflow-hidden lg:h-[80vh] flex items-center transition-all duration-700">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Split Content - Left */}
            <div className="max-w-2xl z-10 px-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light uppercase tracking-wide text-[#111111] mb-6 leading-[1.1]">
                    {slide.title1} <br className="hidden md:block" />
                    <span className="font-semibold">{slide.title2}</span>
                  </h1>
                  <div className="h-1 w-16 bg-black mb-6"></div>
                  <p className="text-lg text-gray-600 mb-10 max-w-lg font-light leading-relaxed">
                    {slide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/collections" className="inline-flex justify-center items-center px-10 py-4 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-gray-800 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                  Shop Now
                </Link>
                <Link to="/story" className="inline-flex justify-center items-center px-10 py-4 bg-transparent border border-black text-black text-sm font-medium uppercase tracking-widest hover:bg-black hover:text-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                  Our Story
                </Link>
              </motion.div>
              <div className="flex items-center gap-4 mt-12">
                 <button onClick={handlePrev} className="p-2 hover:bg-gray-200 rounded-full transition-colors" aria-label="Previous slide">
                   <ChevronLeft className="w-5 h-5" />
                 </button>
                 <div className="flex gap-2">
                   {HERO_SLIDES.map((_, index) => (
                     <button 
                       key={index}
                       onClick={() => setCurrentSlide(index)}
                       className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-black scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                       aria-label={`Go to slide ${index + 1}`}
                     />
                   ))}
                 </div>
                 <button onClick={handleNext} className="p-2 hover:bg-gray-200 rounded-full transition-colors" aria-label="Next slide">
                   <ChevronRight className="w-5 h-5" />
                 </button>
              </div>
            </div>
            {/* Split Content - Right Image placeholder aligned to wireframe */}
            <div className="relative h-[60vh] lg:h-[70vh] w-full mt-10 lg:mt-0 flex justify-center items-center">
              <div className="absolute inset-0 bg-white shadow-xl scale-95 origin-center"></div>
              <AnimatePresence mode="wait">
                <motion.img 
                  key={`image-${currentSlide}`}
                  src={slide.image} 
                  alt={slide.title2} 
                  className="absolute z-10 w-[90%] h-[90%] object-cover shadow-lg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Grid Section - Corresponds to the 4 cards in wireframe */}
      <section className="py-24 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-7xl mx-auto px-6 lg:px-8"
        >
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display text-black uppercase tracking-widest mb-3">Featured Scents</h2>
              <div className="w-16 h-1 bg-black"></div>
            </div>
            <Link to="/collections" className="hidden md:flex items-center text-sm font-semibold uppercase tracking-widest text-black hover:text-gray-500 transition-colors group">
              View All <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. Dark Horizontal Banner - Handcrafted to match wireframe dark section */}
      <section className="py-12 px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto bg-[#222] text-white py-16 px-8 lg:px-16 rounded-sm shadow-xl"
        >
           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-1/3">
                 <h3 className="text-3xl font-display uppercase tracking-widest mb-4">Pure Quality</h3>
                 <div className="w-12 h-1 bg-white mb-6"></div>
                 <p className="text-gray-400 font-light text-sm leading-relaxed">
                   Our elixirs are crafted with the highest concentration of fragrance oils. 
                   Experience uncompromising longevity and distinctive projection.
                 </p>
              </div>
              <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-8">
                 <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-white/10 flex justify-center items-center mb-4 group-hover:bg-white/20 transition-colors">
                      <Droplet className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-medium">Extract</span>
                 </div>
                 <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-white/10 flex justify-center items-center mb-4 group-hover:bg-white/20 transition-colors">
                      <Clock className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-medium">24h Wear</span>
                 </div>
                 <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-white/10 flex justify-center items-center mb-4 group-hover:bg-white/20 transition-colors">
                      <Leaf className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-medium">Natural</span>
                 </div>
                 <div className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-white/10 flex justify-center items-center mb-4 group-hover:bg-white/20 transition-colors">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-medium">Verified</span>
                 </div>
              </div>
           </div>
        </motion.div>
      </section>

      {/* 4. Split Features Layout - Matches wireframe split columns */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="w-16 h-1 bg-black mb-10"></div>
              <h3 className="text-2xl font-display uppercase tracking-widest mb-10">The Architecture</h3>
              <div className="space-y-10">
                {[
                  { title: 'Top Notes', desc: 'The vibrant introduction. Designed to captivate immediately.'},
                  { title: 'Heart Notes', desc: 'The true character. Spices and absolutes forming the essence.'},
                  { title: 'Base Notes', desc: 'The memory. Anchoring the fragrance with profound depth.'},
                  { title: 'Sillage', desc: 'The aura left behind. Perfectly balanced projection.'}
                ].map((item, i) => (
                  <div key={i} className="flex flex-start group">
                    <div className="w-6 h-6 mt-1 mr-6 text-gray-400 group-hover:text-black transition-colors">
                      <Sparkles className="w-full h-full" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest mb-2 text-black">{item.title}</h4>
                      <p className="text-gray-500 font-light text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="w-16 h-1 bg-black mb-10"></div>
              <h3 className="text-2xl font-display uppercase tracking-widest mb-10">The Crafting Process</h3>
              <div className="space-y-10">
                {[
                  { title: 'Sourcing Ingredients', desc: 'Ethically harvested from the finest fields in Grasse, France.'},
                  { title: 'Slow Maceration', desc: 'Aged for up to six months to allow notes to marry beautifully.'},
                  { title: 'Artisan Bottling', desc: 'Hand-poured into thick glass vessels that reflect our heritage.'},
                  { title: 'Quality Control', desc: 'Every batch is personally inspected by our Master Perfumer.'}
                ].map((item, i) => (
                  <div key={i} className="flex flex-start group">
                     <div className="w-12 h-12 bg-[#F7F7F7] flex-shrink-0 mr-6 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
                        <span className="font-display text-lg">0{i+1}</span>
                     </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest mb-2 text-black">{item.title}</h4>
                      <p className="text-gray-500 font-light text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Icon/Trust Row - Matches wireframe 5-column row */}
      <section className="py-16 bg-[#F7F7F7] border-y border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 lg:px-8"
        >
           <div className="flex flex-wrap justify-between items-center gap-8 text-center text-gray-400 grayscale">
              <div className="flex flex-col items-center">
                 <Star className="w-8 h-8 mb-3" />
                 <span className="text-xs uppercase tracking-widest font-semibold">Award Winning</span>
              </div>
              <div className="flex flex-col items-center">
                 <Heart className="w-8 h-8 mb-3" />
                 <span className="text-xs uppercase tracking-widest font-semibold">Cruelty Free</span>
              </div>
              <div className="flex flex-col items-center">
                 <Droplet className="w-8 h-8 mb-3" />
                 <span className="text-xs uppercase tracking-widest font-semibold">Pure Oils</span>
              </div>
              <div className="flex flex-col items-center">
                 <Zap className="w-8 h-8 mb-3" />
                 <span className="text-xs uppercase tracking-widest font-semibold">Fast Shipping</span>
              </div>
              <div className="flex flex-col items-center">
                 <Award className="w-8 h-8 mb-3" />
                 <span className="text-xs uppercase tracking-widest font-semibold">Satisfaction</span>
              </div>
           </div>
        </motion.div>
      </section>

      {/* 6. Call To Action Area - Aligned with wireframe bottom block */}
      <section className="relative py-32 bg-white flex flex-col items-center text-center px-6">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="w-full flex flex-col items-center"
        >
          <div className="w-16 h-1 bg-black mb-8"></div>
          <h2 className="text-4xl lg:text-5xl font-display text-black uppercase tracking-widest mb-6 max-w-2xl">
            Find Your Signature Scent
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl font-light">
            Join our exclusive newsletter to receive early access to limited edition releases and personalized fragrance recommendations.
          </p>
          <form className="flex w-full max-w-md bg-[#F7F7F7] border border-gray-200 p-1" onSubmit={e => e.preventDefault()}>
             <input type="email" placeholder="YOUR EMAIL ADDRESS" className="flex-1 bg-transparent px-4 text-sm outline-none placeholder-gray-400" />
             <button className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gray-800 transition-colors">
               Subscribe
             </button>
          </form>
        </motion.div>
      </section>

    </motion.div>
  );
}

