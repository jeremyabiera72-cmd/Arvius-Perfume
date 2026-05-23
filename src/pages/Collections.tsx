import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';

import prod1 from '../assets/images/product_velvet_rose_1779250646497.png';
import prod2 from '../assets/images/product_noir_ancien_1779250662433.png';
import prod3 from '../assets/images/product_blanc_citron_1779250680277.png';
import prod4 from '../assets/images/product_oud_mystique_1779250718689.png';
import heroImg from '../assets/images/hero_perfume_1779250624036.png'; // Reusing for variety
import aboutImg from '../assets/images/about_hero_1779250745001.png'; // Reusing
import ingredientsImg from '../assets/images/ingredients_1779250782792.png'; // Reusing
import storyImg from '../assets/images/story_hero_1779250765381.png'; // Reusing

const FILTERS = ['All', 'Men', 'Women', 'Unisex', 'Luxury Collection'];

const ALL_PRODUCTS = [
  { id: '1', name: 'Velvet Rose', description: 'Woody & Floral', price: '$240', category: 'Women', imageUrl: prod1 },
  { id: '2', name: 'Noir Ancien', description: 'Spicy & Amber', price: '$285', category: 'Men', imageUrl: prod2 },
  { id: '3', name: 'Blanc Citron', description: 'Fresh & Citrus', price: '$195', category: 'Unisex', imageUrl: prod3 },
  { id: '4', name: 'Oud Mystique', description: 'Rich & Earthy', price: '$310', category: 'Luxury Collection', imageUrl: prod4 },
  { id: '5', name: 'Santal Bleu', description: 'Sandalwood & Sea Salt', price: '$220', category: 'Men', imageUrl: heroImg },
  { id: '6', name: 'Peony Blush', description: 'Soft Floral', price: '$210', category: 'Women', imageUrl: ingredientsImg },
  { id: '7', name: 'Amber Rouge', description: 'Warm & Sensual', price: '$350', category: 'Luxury Collection', imageUrl: aboutImg },
  { id: '8', name: 'Vetiver Green', description: 'Crisp & Earthy', price: '$180', category: 'Unisex', imageUrl: storyImg },
];

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = ALL_PRODUCTS.filter(product => {
    const matchesFilter = activeFilter === 'All' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-12 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center pb-12 border-b border-gray-100"
        >
          <h1 className="text-4xl font-display uppercase tracking-widest text-[#111111] mb-6">Collections</h1>
          
          <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6">
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {FILTERS.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`text-sm font-medium uppercase tracking-wide transition-colors pb-1 ${
                    activeFilter === filter 
                      ? 'text-black border-b border-black' 
                      : 'text-gray-400 hover:text-black'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search fragrances..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F7F7F7] border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-black transition-shadow"
              />
            </div>
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="mt-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-12"
              >
                {filteredProducts.map((product, index) => (
                  <motion.div 
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard {...product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <p className="text-gray-500 font-light">No fragrances found matching your criteria.</p>
                <button 
                  onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
                  className="mt-6 text-sm uppercase tracking-widest border-b border-black pb-1"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
