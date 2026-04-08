
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Recycle, Globe, Droplets, Download, CheckCircle2 } from 'lucide-react';

const Sustainability: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownloadReport = () => {
    setIsDownloading(true);
    // Simulate report generation and download
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadComplete(true);
      
      // Create a mock download
      const element = document.createElement("a");
      const file = new Blob(["Atelier Nova - ESG Report 2025\n\n- Zero Waste Patterns: 85% Efficiency\n- Traceability: 100% Audited Mills\n- Carbon Offset: Verified Projects."], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = "Atelier_Nova_ESG_Report_2025.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setTimeout(() => setDownloadComplete(false), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-24">
      <div className="mb-32">
        <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-nova-accent mb-8 block">Responsibility</span>
        <h1 className="font-serif text-5xl md:text-8xl tracking-tighter mb-12">Engineering a <span className="italic">Lighter</span> Footprint.</h1>
        <p className="text-nova-gray text-lg md:text-xl font-light leading-relaxed max-w-3xl">
          Fashion is the world's second most polluting industry. At Atelier Nova, we believe technology is the key to reversing this trend through precision sourcing and waste elimination.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
        <div className="space-y-16">
          <div className="flex gap-8">
            <Leaf className="text-nova-accent shrink-0" size={32} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Material Traceability</h3>
              <p className="text-sm text-nova-gray leading-relaxed">We audit every mill in our supply chain, ensuring they meet the highest standards for both environmental and social ethics.</p>
            </div>
          </div>
          <div className="flex gap-8">
            <Recycle className="text-nova-accent shrink-0" size={32} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Digital-First Sampling</h3>
              <p className="text-sm text-nova-gray leading-relaxed">Our AI-driven simulation engine reduces the need for physical prototypes by 85%, saving thousands of gallons of water and tons of fabric waste.</p>
            </div>
          </div>
        </div>
        <div className="space-y-16">
          <div className="flex gap-8">
            <Globe className="text-nova-accent shrink-0" size={32} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Carbon Neutral Workflow</h3>
              <p className="text-sm text-nova-gray leading-relaxed">From cloud computation to localized production hubs, we prioritize energy efficiency in every step of the engineering process.</p>
            </div>
          </div>
          <div className="flex gap-8">
            <Droplets className="text-nova-accent shrink-0" size={32} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Conscious Production</h3>
              <p className="text-sm text-nova-gray leading-relaxed">Our Factory Connect platform optimizes production runs to eliminate overstock, which accounts for 30% of industry waste.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-nova-black text-white p-12 md:p-24 flex flex-col md:flex-row items-center justify-between">
        <h2 className="font-serif text-4xl md:text-5xl italic mb-8 md:mb-0">Commit to the future.</h2>
        <button 
          onClick={handleDownloadReport}
          disabled={isDownloading || downloadComplete}
          className="relative px-12 py-5 bg-white text-nova-black text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-nova-accent hover:text-white transition-all disabled:opacity-50 min-w-[280px] overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {isDownloading ? (
              <motion.div 
                key="loading"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-3"
              >
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <Recycle size={14} />
                </motion.div>
                Compiling Data...
              </motion.div>
            ) : downloadComplete ? (
              <motion.div 
                key="complete"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-3 text-emerald-600"
              >
                <CheckCircle2 size={14} />
                Report Dispatched
              </motion.div>
            ) : (
              <motion.div 
                key="idle"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-3"
              >
                <Download size={14} />
                Download ESG Report
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
};

export default Sustainability;
