
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, PlusCircle, Sparkles, Image as ImageIcon } from 'lucide-react';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      setMobileMenuOpen(false);
    };
  }, [location]);

  const navClasses = `fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
    scrolled || !isHome 
      ? 'bg-white/90 backdrop-blur-xl border-nova-border py-3 md:py-4' 
      : 'bg-transparent border-transparent py-5 md:py-7'
  }`;

  const navLinks = [
    { name: 'Vision', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Studio', path: '/studio' },
    { name: 'Collection', path: '/archive' },
    { name: 'Directory', path: '/directory' },
    { name: 'Factory', path: '/factory' },
  ];

  return (
    <>
      <nav className={navClasses}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 z-10">
            <div className="w-8 h-8 bg-nova-black rounded-sm flex items-center justify-center">
              <span className="text-white font-serif text-lg">A</span>
            </div>
            <span className="font-serif text-lg md:text-xl tracking-tight font-medium uppercase">Atelier Nova</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:text-nova-accent ${
                  location.pathname === link.path ? 'text-nova-accent' : 'text-nova-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4 md:space-x-6">
            <Link to="/studio" className="hidden md:flex items-center space-x-2 px-5 py-2.5 bg-nova-black text-white text-[10px] font-bold tracking-widest uppercase hover:bg-nova-black/90 transition-all">
              <PlusCircle size={14} />
              <span>New Project</span>
            </Link>
            
            <button className="md:hidden text-nova-black p-2" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>

            <div className="hidden md:flex w-8 h-8 rounded-full bg-nova-border items-center justify-center overflow-hidden border border-nova-border">
              <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-nova-black z-[110] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center text-nova-black">
                  <span className="font-serif text-lg">A</span>
                </div>
                <span className="text-white font-serif text-xl tracking-tight font-medium uppercase">Atelier Nova</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2">
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    to={link.path} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-serif text-white hover:italic transition-all"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-12 border-t border-white/10 flex flex-col space-y-6">
              <Link to="/studio" onClick={() => setMobileMenuOpen(false)} className="w-full bg-white text-nova-black py-4 text-center text-xs font-bold uppercase tracking-widest">
                Open Studio
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
