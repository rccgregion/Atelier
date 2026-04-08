import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Maximize2, ArrowUpRight, Sparkles, 
  Layers, Wand2, X, Download, ShieldCheck,
  Cpu, Activity, Zap
} from 'lucide-react';
import { GarmentConfig, MaisonType } from '../types';

interface GeneratedDesign {
  id: string;
  name: string;
  maison: MaisonType;
  image: string;
  category: 'Avant-Garde' | 'Minimalist' | 'Heritage' | 'Couture';
  complexity: 'High' | 'Medium' | 'Avant-Garde';
  weight: string;
  config: Partial<GarmentConfig>;
}

/**
 * ARCHIVE DATA: 31 SPECIFIC SPECIMENS
 * Updated with the latest high-fidelity external image URLs.
 */
const GENERATED_DESIGNS: GeneratedDesign[] = [
  { id: 'GD-01', name: 'Obelisk Structure', maison: 'Balenciaga', category: 'Avant-Garde', complexity: 'Avant-Garde', weight: '1.4kg', image: 'https://i.ibb.co/tP4z1fSG/download1.webp', config: { type: 'Column Gown', fabric: 'Double Satin', fit: 'Structural', color: '#121212', maison: 'Balenciaga' } },
  { id: 'GD-02', name: 'Sovereign Heritage', maison: 'Louis Vuitton', category: 'Heritage', complexity: 'High', weight: '2.1kg', image: 'https://i.ibb.co/nNDQSyc3/download2.webp', config: { type: 'Agbada', fabric: 'Aso Oke (Traditional)', embroidery: 'Royal Crest', color: '#927C5A', maison: 'Louis Vuitton' } },
  { id: 'GD-03', name: 'Ethereal Silhouette', maison: 'Dior', category: 'Couture', complexity: 'Medium', weight: '0.6kg', image: 'https://i.ibb.co/TBd76Kqd/download3.webp', config: { type: 'Evening Gown', fabric: 'Silk Charmeuse', fit: 'Bias', color: '#F5F5F0', maison: 'Dior' } },
  { id: 'GD-04', name: 'Monolith Frame', maison: 'Prada', category: 'Minimalist', complexity: 'High', weight: '1.8kg', image: 'https://i.ibb.co/qM48jw4K/download4.webp', config: { type: 'Trench Coat', fabric: 'Gabardine', fit: 'Tailored', color: '#121212', maison: 'Prada' } },
  { id: 'GD-05', name: 'Kinetic Arch', maison: 'Gucci', category: 'Avant-Garde', complexity: 'High', weight: '1.1kg', image: 'https://i.ibb.co/HTS3BDzs/download5.webp', config: { type: 'Pleated Midi', fabric: 'Organza', color: '#FF5F00', maison: 'Gucci' } },
  { id: 'GD-06', name: 'Archive Warp', maison: 'Stella McCartney', category: 'Heritage', complexity: 'Medium', weight: '0.9kg', image: 'https://i.ibb.co/PsRQrZL3/download6.webp', config: { type: 'Iro & Buba', fabric: 'Adire (Hand-dyed)', color: '#003153', maison: 'Stella McCartney' } },
  { id: 'GD-07', name: 'Solar Sculpture', maison: 'Fendi', category: 'Couture', complexity: 'High', weight: '0.8kg', image: 'https://i.ibb.co/xSd2DtVT/download7.webp', config: { type: 'Evening Gown', fabric: 'Silk Charmeuse', color: '#EAA221', maison: 'Fendi' } },
  { id: 'GD-08', name: 'Minimal Form', maison: 'Balenciaga', category: 'Minimalist', complexity: 'High', weight: '1.2kg', image: 'https://i.ibb.co/NnswT5tp/download8.webp', config: { type: 'Cocoon Coat', fabric: 'Double-faced Wool', fit: 'Cocoon', color: '#121212', maison: 'Balenciaga' } },
  { id: 'GD-09', name: 'Avant-Garde Draping', maison: 'Louis Vuitton', category: 'Avant-Garde', complexity: 'Avant-Garde', weight: '1.7kg', image: 'https://i.ibb.co/rK3XCCGC/download9.webp', config: { type: 'Architectural Cape', fabric: 'Technical Nylon', fit: 'Oversized', color: '#3C3C3C', maison: 'Louis Vuitton' } },
  { id: 'GD-10', name: 'Precision Linear', maison: 'Dior', category: 'Minimalist', complexity: 'Medium', weight: '0.7kg', image: 'https://i.ibb.co/Pv95Fyxp/download10.webp', config: { type: 'Shift Dress', fabric: 'Heavy Silk Crepe', color: '#F5F5F0', maison: 'Dior' } },
  { id: 'GD-13', name: 'Heritage Lattice', maison: 'Prada', category: 'Heritage', complexity: 'High', weight: '1.3kg', image: 'https://i.ibb.co/hRvLbTDn/download13.webp', config: { type: 'Deconstructed Blazer', fabric: 'Jacquard (Archive)', color: '#121212', maison: 'Prada' } },
  { id: 'GD-14', name: 'Couture Flow', maison: 'Gucci', category: 'Couture', complexity: 'High', weight: '0.9kg', image: 'https://i.ibb.co/bRYcJ6DQ/download14.webp', config: { type: 'Ball Gown', fabric: 'Organza', color: '#FF5F00', maison: 'Gucci' } },
  { id: 'GD-15', name: 'Circular Logic', maison: 'Stella McCartney', category: 'Minimalist', complexity: 'Medium', weight: '0.8kg', image: 'https://i.ibb.co/XxJgWr2V/download15.webp', config: { type: 'Utility Parka', fabric: 'Pure Tech (Carbon Capturing)', color: '#009B4D', maison: 'Stella McCartney' } },
  { id: 'GD-16', name: 'Kinetic Volume', maison: 'Fendi', category: 'Avant-Garde', complexity: 'Avant-Garde', weight: '1.9kg', image: 'https://i.ibb.co/k2Jy4Kzq/download16.webp', config: { type: 'Opera Coat', fabric: 'Zibeline Silk', fit: 'Oversized', color: '#EAA221', maison: 'Fendi' } },
  { id: 'GD-17', name: 'Heritage Structural', maison: 'Balenciaga', category: 'Heritage', complexity: 'High', weight: '2.5kg', image: 'https://i.ibb.co/7dQxq1QC/download17.webp', config: { type: 'Architectural Cape', fabric: 'Wool 150s', fit: 'Structural', color: '#121212', maison: 'Balenciaga' } },
  { id: 'GD-18', name: 'Elite Synthesis', maison: 'Louis Vuitton', category: 'Couture', complexity: 'High', weight: '1.1kg', image: 'https://i.ibb.co/KpGFKWcz/download18.webp', config: { type: 'Evening Gown', fabric: 'Silk Charmeuse', color: '#121212', maison: 'Louis Vuitton' } },
  { id: 'GD-19', name: 'Draped Void', maison: 'Dior', category: 'Avant-Garde', complexity: 'High', weight: '1.0kg', image: 'https://i.ibb.co/hRjrRStD/download19.webp', config: { type: 'Column Gown', fabric: 'Double Satin', fit: 'Structural', color: '#F5F5F0', maison: 'Dior' } },
  { id: 'GD-20', name: 'Prada Intelligence', maison: 'Prada', category: 'Couture', complexity: 'High', weight: '1.2kg', image: 'https://i.ibb.co/8L1R0hZs/download20.webp', config: { type: 'Evening Gown', fabric: 'Gabardine', fit: 'Tailored', color: '#121212', maison: 'Prada' } },
  { id: 'GD-21', name: 'Traditional Bloom', maison: 'Gucci', category: 'Heritage', complexity: 'Medium', weight: '1.4kg', image: 'https://i.ibb.co/8DTxS9Nw/download21.webp', config: { type: 'Kaftan', fabric: 'Adire (Hand-dyed)', color: '#0047AB', maison: 'Gucci' } },
  { id: 'GD-22', name: 'Stella Avant-Garde', maison: 'Stella McCartney', category: 'Avant-Garde', complexity: 'Avant-Garde', weight: '1.1kg', image: 'https://i.ibb.co/NnbqyJ5b/download22.webp', config: { type: 'Architectural Cape', fabric: 'Mycelium Leather', color: '#1B4332', maison: 'Stella McCartney' } },
  { id: 'GD-23', name: 'Fendi Minimalist', maison: 'Fendi', category: 'Minimalist', complexity: 'Medium', weight: '0.7kg', image: 'https://i.ibb.co/4vqygTR/download23.webp', config: { type: 'Shift Dress', fabric: 'Cashmere', color: '#B7B1A5', maison: 'Fendi' } },
  { id: 'GD-24', name: 'Balenciaga Couture', maison: 'Balenciaga', category: 'Couture', complexity: 'High', weight: '1.8kg', image: 'https://i.ibb.co/WvkR59sY/download24.webp', config: { type: 'Evening Gown', fabric: 'Zibeline Silk', color: '#121212', maison: 'Balenciaga' } },
  { id: 'GD-25', name: 'LV Minimal Frame', maison: 'Louis Vuitton', category: 'Minimalist', complexity: 'Medium', weight: '1.5kg', image: 'https://i.ibb.co/zWn8cyXz/download25.webp', config: { type: 'Trench Coat', fabric: 'Technical Nylon', color: '#121212', maison: 'Louis Vuitton' } },
  { id: 'GD-26', name: 'Heritage Dior', maison: 'Dior', category: 'Heritage', complexity: 'High', weight: '1.2kg', image: 'https://i.ibb.co/Fbfkz8mw/download26.webp', config: { type: 'Iro & Buba', fabric: 'Silk Charmeuse', color: '#F5F5F0', maison: 'Dior' } },
  { id: 'GD-27', name: 'Prada Experimental', maison: 'Prada', category: 'Avant-Garde', complexity: 'Avant-Garde', weight: '1.6kg', image: 'https://i.ibb.co/WNn8gPrm/download27.webp', config: { type: 'Architectural Cape', fabric: 'Technical Nylon', fit: 'Boxy', color: '#121212', maison: 'Prada' } },
  { id: 'GD-28', name: 'Gucci Minimal', maison: 'Gucci', category: 'Minimalist', complexity: 'Medium', weight: '0.8kg', image: 'https://i.ibb.co/G3cb7ZLt/download28.webp', config: { type: 'Minimalist Shirt', fabric: 'Egyptian Cotton', color: '#FFFFFF', maison: 'Gucci' } },
  { id: 'GD-29', name: 'Stella Couture', maison: 'Stella McCartney', category: 'Couture', complexity: 'High', weight: '1.0kg', image: 'https://i.ibb.co/1fpTZTt1/download29.webp', config: { type: 'Evening Gown', fabric: 'Recycled Parachute', color: '#003153', maison: 'Stella McCartney' } },
  { id: 'GD-30', name: 'Fendi Heritage', maison: 'Fendi', category: 'Heritage', complexity: 'High', weight: '1.4kg', image: 'https://i.ibb.co/hxQ0FR39/download30.webp', config: { type: 'Kaftan', fabric: 'Velvet', color: '#4A0E0E', maison: 'Fendi' } },
  { id: 'GD-31', name: 'Balenciaga Minimal', maison: 'Balenciaga', category: 'Minimalist', complexity: 'High', weight: '2.0kg', image: 'https://i.ibb.co/N2GMbkJs/download31.webp', config: { type: 'Sack Dress', fabric: 'Heavy Silk Crepe', color: '#121212', maison: 'Balenciaga' } },
  { id: 'GD-32', name: 'LV Heritage Wrap', maison: 'Louis Vuitton', category: 'Heritage', complexity: 'High', weight: '1.5kg', image: 'https://i.ibb.co/8gzRnkw5/download32.webp', config: { type: 'Iro & Buba', fabric: 'Atiku Premium', color: '#121212', maison: 'Louis Vuitton' } },
  { id: 'GD-33', name: 'Dior Couture Arch', maison: 'Dior', category: 'Couture', complexity: 'High', weight: '1.2kg', image: 'https://i.ibb.co/d0sTKt2Z/download33.webp', config: { type: 'Evening Gown', fabric: 'Double Satin', color: '#FFFFFF', maison: 'Dior' } }
];

const GalleryItem: React.FC<{ design: GeneratedDesign; onClick: () => void }> = ({ design, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={onClick}
      className="group relative bg-white border border-nova-border overflow-hidden cursor-pointer shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 paper-texture rounded-sm"
    >
      <div className="aspect-[3/4] overflow-hidden bg-nova-bg flex items-center justify-center relative">
        <img 
          src={design.image} 
          alt={design.name}
          className="w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-nova-black/0 group-hover:bg-nova-black/10 transition-colors duration-500" />
      </div>

      <div className="absolute inset-0 bg-nova-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8">
        <div className="flex justify-between items-start">
           <div className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-[8px] font-bold text-white uppercase tracking-widest">
              ID: {design.id}
           </div>
           <div className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-nova-black">
              <Maximize2 size={16} />
           </div>
        </div>
        
        <div className="bg-white/95 backdrop-blur-xl p-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl rounded-sm">
           <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-nova-accent mb-1 block">{design.maison} Archive</span>
           <h3 className="font-serif text-2xl italic mb-4 leading-tight">{design.name}</h3>
           
           <div className="grid grid-cols-2 gap-4 mb-4 border-t border-nova-border/30 pt-4">
              <div className="flex flex-col border-r border-nova-border/30 pr-4">
                 <span className="text-[7px] font-bold uppercase tracking-widest text-nova-gray">Complexity</span>
                 <span className="text-[9px] font-bold uppercase">{design.complexity}</span>
              </div>
              <div className="flex flex-col pl-2">
                 <span className="text-[7px] font-bold uppercase tracking-widest text-nova-gray">Mass Spec</span>
                 <span className="text-[9px] font-bold uppercase">{design.weight}</span>
              </div>
           </div>

           <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-nova-black">
              <div className="flex items-center gap-2">
                <Activity size={12} className="text-emerald-500" />
                <span>Verified Spec</span>
              </div>
              <ArrowUpRight size={14} className="opacity-40" />
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedDesign, setSelectedDesign] = useState<GeneratedDesign | null>(null);
  const navigate = useNavigate();

  const filteredDesigns = filter === 'All' 
    ? GENERATED_DESIGNS 
    : GENERATED_DESIGNS.filter(d => d.category === filter);

  const handleRemix = (design: GeneratedDesign) => {
    navigate('/studio', { state: { config: design.config } });
  };

  return (
    <div className="min-h-screen bg-nova-bg pb-40">
      {/* Editorial Header */}
      <section className="pt-32 pb-20 px-6 md:px-10 bg-white border-b border-nova-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-nova-bg/20 drafting-grid opacity-30" />
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-4 mb-8">
              <Sparkles size={18} className="text-nova-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-nova-accent">Collection Archive</span>
            </div>
            <h1 className="font-serif text-6xl md:text-9xl tracking-tighter leading-[0.85] italic">
              Archival <span className="not-italic">Specimens</span>
            </h1>
            <p className="mt-8 text-nova-gray text-lg md:text-xl font-light leading-relaxed max-w-xl">
              A curated repository of 31 generative specimens. Each piece is displayed in high-fidelity color to showcase material and structural detail.
            </p>
          </div>
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
            {['All', 'Avant-Garde', 'Minimalist', 'Heritage', 'Couture'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-bold uppercase tracking-widest whitespace-nowrap px-8 py-3 rounded-full border transition-all ${filter === cat ? 'bg-nova-black text-white border-nova-black shadow-2xl' : 'text-nova-gray border-nova-border hover:border-nova-black bg-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid - Improved structured layout */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-10 py-20">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12"
        >
          {filteredDesigns.map((design) => (
            <GalleryItem 
              key={design.id} 
              design={design} 
              onClick={() => setSelectedDesign(design)} 
            />
          ))}
        </motion.div>
      </main>

      {/* Fullscreen Masterpiece Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-white flex flex-col lg:flex-row"
          >
            {/* Visual Section */}
            <div className="w-full lg:w-[60%] h-[50vh] lg:h-full relative overflow-hidden bg-nova-bg flex items-center justify-center">
              <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                src={selectedDesign.image} 
                className="w-full h-full object-contain" 
                alt={selectedDesign.name}
              />
              <button 
                onClick={() => setSelectedDesign(null)}
                className="absolute top-10 left-10 w-14 h-14 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-nova-black hover:bg-nova-black hover:text-white transition-all z-10 shadow-xl"
              >
                <X size={24} />
              </button>
            </div>

            {/* Technical Data Section */}
            <div className="w-full lg:w-[40%] h-[50vh] lg:h-full p-12 md:p-24 flex flex-col justify-between bg-white overflow-y-auto custom-scrollbar relative border-l border-nova-border">
              <div className="absolute top-0 right-0 w-32 h-32 drafting-grid opacity-10 pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-4 mb-10 text-nova-accent">
                   <ShieldCheck size={20} />
                   <span className="text-[10px] font-bold uppercase tracking-[0.6em]">Archival Verified Specification</span>
                </div>
                
                <h2 className="font-serif text-5xl md:text-7xl tracking-tighter italic mb-10 leading-tight">{selectedDesign.name}</h2>
                
                <div className="space-y-12">
                   <section>
                      <label className="text-[9px] font-bold uppercase tracking-[0.4em] text-nova-gray mb-6 block">The Architectural Context</label>
                      <p className="text-xl md:text-2xl font-light leading-relaxed text-nova-black/80 italic">
                         A rigorous exploration of <span className="font-bold not-italic">{selectedDesign.maison}’s</span> design language. This specimen utilizes {selectedDesign.category.toLowerCase()} geometry to solve for both volume and functional wearability.
                      </p>
                   </section>

                   <div className="grid grid-cols-2 gap-12">
                      <section>
                         <label className="text-[9px] font-bold uppercase tracking-[0.4em] text-nova-gray mb-3 block">Primary Fabric</label>
                         <div className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-nova-accent" />
                            <span className="text-sm font-bold uppercase tracking-widest">{selectedDesign.config.fabric}</span>
                         </div>
                      </section>
                      <section>
                         <label className="text-[9px] font-bold uppercase tracking-[0.4em] text-nova-gray mb-3 block">Estimated Mass</label>
                         <div className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-nova-black" />
                            <span className="text-sm font-bold uppercase tracking-widest">{selectedDesign.weight}</span>
                         </div>
                      </section>
                   </div>

                   <section className="p-10 bg-nova-bg/40 border border-nova-border rounded-sm relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Cpu size={80} />
                      </div>
                      <div className="flex items-center gap-3 mb-6">
                         <Layers size={18} className="text-nova-accent" />
                         <span className="text-[9px] font-bold uppercase tracking-widest">Digital Twin Telemetry</span>
                      </div>
                      <div className="space-y-4 font-mono text-[11px] text-nova-gray uppercase tracking-tighter">
                         <div className="flex justify-between border-b border-nova-border/40 pb-2"><span>Blueprint Status</span> <span className="text-emerald-600 font-bold">LOCKED_SYNCED</span></div>
                         <div className="flex justify-between border-b border-nova-border/40 pb-2"><span>Maison Auth Code</span> <span>{selectedDesign.id}_VERIFIED</span></div>
                         <div className="flex justify-between"><span>Structural Rigidity</span> <span>{selectedDesign.complexity === 'Avant-Garde' ? 'Variable' : 'Static High'}</span></div>
                      </div>
                   </section>
                </div>
              </div>

              <div className="pt-20 space-y-4">
                <button 
                  onClick={() => handleRemix(selectedDesign)}
                  className="w-full bg-nova-black text-white py-6 text-[11px] font-bold uppercase tracking-[0.5em] flex items-center justify-center gap-4 hover:bg-nova-accent transition-all shadow-3xl group"
                >
                  <Wand2 size={18} className="group-hover:rotate-12 transition-transform" /> 
                  Remix_In_Studio
                </button>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex-1 border border-nova-border py-6 text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:border-nova-black transition-all">
                    <Download size={16} /> Tech_Pack
                  </button>
                  <button className="flex-1 border border-nova-border py-6 text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:border-nova-black transition-all">
                    <Zap size={16} /> Mint_NFT
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;