import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'motion/react';

import prod1 from '../assets/images/product_velvet_rose_1779250646497.png';
import prod2 from '../assets/images/product_noir_ancien_1779250662433.png';
import prod3 from '../assets/images/product_blanc_citron_1779250680277.png';
import prod4 from '../assets/images/product_oud_mystique_1779250718689.png';
import heroImg from '../assets/images/hero_perfume_1779250624036.png';
import ingredientsImg from '../assets/images/ingredients_1779250782792.png';
import aboutImg from '../assets/images/about_hero_1779250745001.png';
import storyImg from '../assets/images/story_hero_1779250765381.png';

const MOCK_DB: Record<string, any> = {
  '1': { id: '1', name: 'Velvet Rose', description: 'Woody & Floral', price: '$240', size: '100ml / 3.4 oz', imageUrl: prod1, details: 'A harmonious blend of dark Damask rose and smoky oud wood. Velvet Rose is an intoxicating, gender-neutral fragrance that evokes the mystery of a midnight garden.', topNotes: 'Bergamot, Clove', middleNotes: 'Damask Rose, Saffron', baseNotes: 'Agarwood (Oud), Praline' },
  '2': { id: '2', name: 'Noir Ancien', description: 'Spicy & Amber', price: '$285', size: '100ml / 3.4 oz', imageUrl: prod2, details: 'A sophisticated combination of spicy nuances and warm amber. Noir Ancien brings an air of elegance and depth, perfect for an evening statement.', topNotes: 'Black Pepper, Cardamom', middleNotes: 'Incense, Leather', baseNotes: 'Amber, Patchouli' },
  '3': { id: '3', name: 'Blanc Citron', description: 'Fresh & Citrus', price: '$195', size: '100ml / 3.4 oz', imageUrl: prod3, details: 'A vibrant burst of zesty citrus over a clean, musky base. Blanc Citron is your refreshing signature scent, reminiscent of a Mediterranean breeze.', topNotes: 'Lemon, Bergamot', middleNotes: 'Neroli, Jasmine', baseNotes: 'White Musk, Cedarwood' },
  '4': { id: '4', name: 'Oud Mystique', description: 'Rich & Earthy', price: '$310', size: '100ml / 3.4 oz', imageUrl: prod4, details: 'An opulent journey into the heart of earthy richness. Oud Mystique captivates with rare resins and luxurious woods, leaving a trail of absolute luxury.', topNotes: 'Saffron, Nutmeg', middleNotes: 'Oud, Sandalwood', baseNotes: 'Vanilla, Ambergris' },
  '5': { id: '5', name: 'Santal Bleu', description: 'Sandalwood & Sea Salt', price: '$220', size: '100ml / 3.4 oz', imageUrl: heroImg, details: 'An unexpected marriage of creamy sandalwood and crisp sea air. Santal Bleu offers a serene coastal escape rounded by warm woodsy embrace.', topNotes: 'Sea Salt, Grapefruit', middleNotes: 'Violet Leaf, Sage', baseNotes: 'Sandalwood, Musk' },
  '6': { id: '6', name: 'Peony Blush', description: 'Soft Floral', price: '$210', size: '100ml / 3.4 oz', imageUrl: ingredientsImg, details: 'The delicate grace of blooming peonies infused with soft white woods. Peony Blush is the epitome of ethereal femininity and subtle charm.', topNotes: 'Red Apple, Mandarin', middleNotes: 'Peony, Rose, Jasmine', baseNotes: 'Suede, White Woods' },
  '7': { id: '7', name: 'Amber Rouge', description: 'Warm & Sensual', price: '$350', size: '100ml / 3.4 oz', imageUrl: aboutImg, details: 'A deeply sensual potion fueled by fiery amber and sweet woods. Amber Rouge leaves an unforgettable impression of warmth, confidence, and allure.', topNotes: 'Bitter Almond, Saffron', middleNotes: 'Egyptian Jasmine, Cedar', baseNotes: 'Ambergris, Woody Notes' },
  '8': { id: '8', name: 'Vetiver Green', description: 'Crisp & Earthy', price: '$180', size: '100ml / 3.4 oz', imageUrl: storyImg, details: 'The sharp, invigorating presence of fresh vetiver roots enveloped in green leaves. Vetiver Green is a clean, sharp fragrance with a grounded essence.', topNotes: 'Grapefruit, Pink Pepper', middleNotes: 'Geranium, Magnolia', baseNotes: 'Vetiver, Oakmoss' },
};

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  
  // In a real app, we'd fetch the product by ID. For now, fallback to the first item if not found.
  const product = MOCK_DB[id as keyof typeof MOCK_DB] || MOCK_DB['1'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white min-h-screen pt-12 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-8 sm:mb-12"
        >
          <Link to="/" className="hover:text-black transition-colors">Home</Link> 
          <span className="mx-2">/</span> 
          <Link to="/collections" className="hover:text-black transition-colors">Collections</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.name}</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-[#F7F7F7] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] relative"
          >
             <img src={product.imageUrl} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>

          {/* Right: Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <h1 className="text-3xl sm:text-4xl font-display uppercase tracking-widest text-[#111111] mb-2">{product.name}</h1>
            <p className="text-gray-500 font-light mb-6">{product.description}</p>
            <p className="text-2xl font-medium mb-8">{product.price}</p>

            <div className="border-t border-b border-gray-100 py-6 mb-8">
               <p className="text-sm text-gray-700 leading-relaxed font-light">{product.details}</p>
            </div>

            <div className="mb-10 space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 block mb-1">Top Notes</span>
                <span className="text-sm">{product.topNotes}</span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 block mb-1">Heart Notes</span>
                <span className="text-sm">{product.middleNotes}</span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 block mb-1">Base Notes</span>
                <span className="text-sm">{product.baseNotes}</span>
              </div>
            </div>

            {/* Action Area */}
            <div className="flex flex-col sm:flex-row gap-4">
               {/* Quantity Selector */}
               <div className="flex items-center border border-gray-300 w-full sm:w-32">
                 <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-gray-500 hover:text-black transition-colors">-</button>
                 <span className="flex-1 text-center font-medium">{quantity}</span>
                 <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-gray-500 hover:text-black transition-colors">+</button>
               </div>
               
               {/* Add to Cart */}
               <button className="flex-1 bg-black text-white px-8 py-4 text-sm font-medium uppercase tracking-widest hover:bg-gray-800 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                 Add To Cart
               </button>
            </div>

            <div className="mt-8 text-xs text-gray-400 space-y-2 font-light">
               <p>Free standard shipping on all orders.</p>
               <p>Complimentary samples included.</p>
            </div>

          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
