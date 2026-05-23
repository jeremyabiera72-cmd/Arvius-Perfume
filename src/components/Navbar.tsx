import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Collections', path: '/collections' },
    { name: 'Our Story', path: '/story' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-white py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-display font-semibold tracking-widest text-primary-text uppercase hover:opacity-70 transition-opacity duration-300">
              ARVIOS
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'relative text-sm font-medium tracking-wide uppercase py-1 transition-colors hover:text-black',
                    isActive ? 'text-black' : 'text-gray-400',
                    'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black after:transition-transform after:duration-300 after:ease-out',
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100 after:origin-left'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <Link
              to="/collections"
              className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-black text-white text-sm font-medium uppercase tracking-wide hover:bg-gray-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              Shop Collection
            </Link>
            
            <button className="text-primary-text hover:text-gray-500 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            
            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button
                type="button"
                className="text-primary-text"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-4 text-base font-medium tracking-wide text-center uppercase border-b border-gray-50',
                    isActive ? 'text-black' : 'text-gray-500'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 flex justify-center">
              <Link
                to="/collections"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-6 py-3 bg-black text-white text-sm font-medium uppercase tracking-wide hover:bg-gray-800"
              >
                Shop Collection
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
