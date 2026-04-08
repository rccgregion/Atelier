import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, MoveRight, Layers, Fingerprint, Construction } from 'lucide-react';

const Home: React.FC = () => {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const imageY = useTransform(scrollY, [0, 1000], [0, 200]);
  const textY = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="bg-nova-bg">
      {/* Immersive Cinematic Hero */}
      <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-white">
        <motion.div 
          style={{ opacity: heroOpacity }}
          className="absolute inset-0 z-0 flex flex-col md:flex-row"
        >
          {/* Left: Cinematic Image with Parallax */}
          <div className="w-full md:w-1/2 h-[40%] md:h-full overflow-hidden relative">
            <motion.div style={{ y: imageY }} className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2520&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale brightness-90"
                alt="Editorial Fashion"
              />
            </motion.div>
            <div className="absolute inset-0 bg-nova-black/10"></div>
          </div>
          
          {/* Right: Architectural Void */}
          <div className="w-full md:w-1/2 h-[60%] md:h-full bg-nova-bg"></div>
        </motion.div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col items-center md:items-start pt-[30%] md:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ y: textY }}
            className="md:ml-[45%] lg:ml-[40%] text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-4 mb-6 md:mb-8">
              <span className="text-[9px] md:text-[10px] font-bold tracking-[0.6em] uppercase text-nova-accent">Atelier Nova Archive</span>
              <div className="hidden md:block w-12 h-[1px] bg-nova-accent/30"></div>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif tracking-tighter leading-[0.85] text-nova-black mb-8 md:mb-12">
              Digital <br />
              <span className="italic font-light opacity-80">Couture</span> <br />
              Atelier
            </h1>

            <div className="max-w-md mx-auto md:mx-0">
              <p className="text-base md:text-xl text-nova-gray font-light leading-relaxed mb-10 md:mb-14 px-4 md:px-0">
                The industrial bridge for generative fashion. We transform silhouettes into production-ready blueprints with surgical precision.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-6 sm:space-y-0 sm:space-x-10">
                <Link to="/studio" className="group flex items-center space-x-6 bg-nova-black text-white px-10 md:px-12 py-5 md:py-6 text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-nova-accent transition-all duration-700 shadow-2xl w-full sm:w-auto justify-center">
                  <span>Enter Studio</span>
                  <MoveRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
                </Link>
                <Link to="/about" className="text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase border-b border-nova-black/10 pb-2 hover:border-nova-black transition-all">
                  Our Thesis
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Side Badge */}
        <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 hidden lg:block overflow-hidden h-64 w-12 border-r border-nova-border">
          <div className="rotate-90 origin-left translate-x-1 text-[9px] font-bold tracking-[0.8em] uppercase text-nova-gray whitespace-nowrap opacity-40">
            Lagos & Milan &bull; v2.2.0
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 md:py-40 px-6 md:px-10 bg-white border-b border-nova-border">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div>
              <h2 className="text-[9px] md:text-[10px] font-bold tracking-[0.5em] uppercase text-nova-accent mb-8 md:mb-12">Architecture</h2>
              <h3 className="font-serif text-3xl md:text-6xl tracking-tighter leading-tight mb-10 md:mb-12">
                Bridging generative art <br />
                <span className="italic">with industrial</span> reality.
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                {[
                  { icon: <Sparkles className="text-nova-accent" />, title: "Intelligence", desc: "Native agent researches the entire web for unique silhouettes." },
                  { icon: <Construction className="text-nova-accent" />, title: "Bridge", desc: "Convert renders into technical blueprints for factories." },
                  { icon: <Layers className="text-nova-accent" />, title: "Fidelity", desc: "Automated tech-packs exported in production-ready DXF." },
                  { icon: <ArrowRight className="text-nova-accent" />, title: "Sourcing", desc: "Direct integration with premium sustainable textile mills." }
                ].map((feat, i) => (
                  <div key={i} className="flex flex-col space-y-3">
                    <div className="w-10 h-10 rounded-full bg-nova-bg flex items-center justify-center">{feat.icon}</div>
                    <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{feat.title}</h4>
                    <p className="text-[11px] md:text-sm text-nova-gray leading-relaxed font-light">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-nova-bg rounded-full scale-90 border border-nova-border"></div>
               <img 
                src="https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=2574&auto=format&fit=crop" 
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-3xl grayscale"
                alt="Construction"
               />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;