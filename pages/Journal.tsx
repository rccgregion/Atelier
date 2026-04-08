
import React from 'react';
import { motion } from 'framer-motion';

const ARTICLES = [
  {
    category: 'Design Intelligence',
    title: 'The Future of Generative Silhouette Analysis',
    date: 'February 12, 2025',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2670&auto=format&fit=crop'
  },
  {
    category: 'Atelier News',
    title: 'Bridging the Gap: From Lagos to Milan',
    date: 'January 28, 2025',
    image: 'https://images.unsplash.com/photo-1539109132381-31a1c97757d8?q=80&w=2574&auto=format&fit=crop'
  },
  {
    category: 'Sustainability',
    title: 'Zero-Waste Pattern Cutting in the Digital Age',
    date: 'January 15, 2025',
    image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=2511&auto=format&fit=crop'
  }
];

const Journal: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-24">
      <div className="mb-24">
        <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-nova-accent mb-8 block">Editorial</span>
        <h1 className="font-serif text-5xl md:text-8xl tracking-tighter mb-12">The Nova Journal</h1>
        <p className="text-nova-gray text-lg font-light leading-relaxed max-w-2xl">
          Explorations in the evolution of fashion technology, craftsmanship, and the digital frontier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {ARTICLES.map((article, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[4/5] overflow-hidden mb-8 bg-nova-bg">
              <img 
                src={article.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt={article.title}
              />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-accent mb-4 block">{article.category}</span>
            <h3 className="font-serif text-3xl mb-4 group-hover:italic transition-all leading-tight">{article.title}</h3>
            <span className="text-[10px] font-mono text-nova-gray uppercase tracking-widest">{article.date}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Journal;
