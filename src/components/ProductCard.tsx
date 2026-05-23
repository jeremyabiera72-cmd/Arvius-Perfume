import { Link } from 'react-router-dom';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

export default function ProductCard({ id, name, description, price, imageUrl }: ProductCardProps) {
  return (
    <Link to={`/product/${id}`} className="group block cursor-pointer">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F7F7F7] mb-6 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
          <span className="bg-white text-black px-8 py-3 text-xs font-semibold uppercase tracking-widest inline-block mx-auto whitespace-nowrap shadow-lg hover:bg-black hover:text-white transition-colors duration-300">
            View Details
          </span>
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-display text-primary-text mb-1 uppercase tracking-wide group-hover:text-gray-600 transition-colors">{name}</h3>
        <p className="text-sm text-gray-500 mb-2 font-light">{description}</p>
        <p className="text-base font-medium">{price}</p>
      </div>
    </Link>
  );
}
