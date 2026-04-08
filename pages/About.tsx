
import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Factory, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32"
      >
        <div>
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-nova-accent mb-8 block">Our DNA</span>
          <h1 className="font-serif text-5xl md:text-8xl tracking-tighter mb-12">The Union of Art & <span className="italic">Engineering</span>.</h1>
          <p className="text-nova-gray text-lg md:text-xl font-light leading-relaxed mb-8">
            Atelier Nova was founded at the intersection of Lagos and Milan, born from a desire to preserve the heritage of craftsmanship while embracing the precision of the digital age.
          </p>
          <div className="bg-nova-bg/40 border-l-2 border-nova-accent p-8 mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-3">
              <Cpu size={16} /> The Industrial Bridge
            </h3>
            <p className="text-sm text-nova-black font-medium leading-relaxed italic">
              "We solve the missing link in fashion technology: the translation of generative creative concepts into physical, constructible garments. We don't just generate images; we engineer silhouettes."
            </p>
          </div>
          <p className="text-nova-gray text-sm md:text-base font-light leading-relaxed">
            We are not just a software company; we are an atelier for the 21st century. Our tools are designed to amplify human creativity, reducing the technical friction between a vision and a finished garment.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2574&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale"
            alt="Atelier workspace"
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-nova-border pt-24">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2"><Ruler size={14} /> Our Mission</h3>
          <p className="text-sm text-nova-gray leading-relaxed">To democratize high-fidelity garment engineering and bridge the gap between independent designers and elite manufacturing through technical precision.</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2"><Cpu size={14} /> The Process</h3>
          <p className="text-sm text-nova-gray leading-relaxed">Using search-grounded AI and structural Logic Guards, we provide designers with contextually aware tools that understand both runway history and factory constraints.</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2"><Factory size={14} /> Global Impact</h3>
          <p className="text-sm text-nova-gray leading-relaxed">By optimizing supply chains and ensuring a constructible "Digital Twin" for every design, we are building a more sustainable future for fashion.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
