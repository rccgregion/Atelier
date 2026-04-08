import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp,
  RefreshCcw,
  Search,
  ArrowUpRight
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { SecurityService } from '../services/securityService';

const TREND_DATA = [
  {
    rank: "01",
    designer: "Veekee James",
    aesthetic: "The Cinched Architecture",
    tags: ["Red Carpet", "Hyper-feminine", "Corsetry"],
    description: "Victoria James has redefined the modern red-carpet silhouette through a surgical focus on 'The Cinched Waist.' Her design language blends heavy fabric manipulation with illusion mesh to create structurally imposing forms that celebrate the feminine archetype.",
    moment: "Styled Bonang Matheba for the Miss South Africa 2024 finale; crafted 14 global-standard custom looks for her own viral wedding archive.",
    image: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=2574&auto=format&fit=crop" 
  },
  {
    rank: "02",
    designer: "Oríré",
    aesthetic: "Minimalist Structuralism",
    tags: ["Ready-to-Wear", "Sculptural Ruffles", "Clean Lines"],
    description: "Led by Orire Aleshinloye, Oríré occupies the intersection of effortless ready-to-wear and sculptural statement. Utilizing heavyweight crepe and bold, solid palettes, the brand creates sophisticated silhouettes that translate indigenous craftsmanship into a global luxury dialect.",
    moment: "Endorsed by the Duchess of Sussex, Meghan Markle, during her 2024 Nigerian visit, triggering a global viral 'Dire' dress sensation.",
    image: "https://images.unsplash.com/photo-1591360236480-9c6a4cb3a6de?q=80&w=2574&auto=format&fit=crop"
  },
  {
    rank: "03",
    designer: "Lagos Space Programme",
    aesthetic: "The Decolonial Vanguard",
    tags: ["Non-binary", "Speculative Heritage", "Tailoring"],
    description: "Adeju Thompson explores Yoruba archival heritage through a speculative, futuristic lens. Blending traditional Adire indigo-dyed textiles with sharp British tailoring, the house serves as a leading intellectual voice in decolonial African design.",
    moment: "Recipient of the International Woolmark Prize; presented the Fall/Winter 2025 'Rock n Roll' collection at Paris Fashion Week.",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2570&auto=format&fit=crop"
  },
  {
    rank: "04",
    designer: "Fruché",
    aesthetic: "Liquid Pleats & Futurism",
    tags: ["Cultural Reimagining", "Metallic", "Liquid Pleats"],
    description: "Frank Aghuno specialized in reimagining Nigerian cultural artifacts—like the Gele or Iro and Buba—into metallic, pleated luxury garments. Fruché's 'liquid' approach to pleating and fearless color stories push the boundaries of cultural futurism.",
    moment: "Global superstar Ciara closed their Lagos Fashion Week 2025 show; Jury’s Special Mention at 'Africa Fashion Up' in Paris.",
    image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2570&auto=format&fit=crop"
  },
  {
    rank: "05",
    designer: "Mai Atafo",
    aesthetic: "Savile Row Excellence",
    tags: ["Bespoke Tailoring", "Sharp Lines", "Heritage"],
    description: "Gabriel Mai Atafo is the definitive voice in African bespoke tailoring. Combining the precision of Savile Row with Nigerian cultural nuances, the atelier produces garments of unmatched structural integrity and timeless elegance.",
    moment: "Dressing the winners of Miss Universe 2024 and maintaining a decade-long dominance in African luxury menswear.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2571&auto=format&fit=crop"
  }
];

const Trends: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [sources, setSources] = useState<{uri: string, title: string}[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleQuery = async () => {
    const text = query.trim();
    if (!text) return;
    
    if (!SecurityService.throttle('trend-intelligence', 5000)) {
      alert("Rate limit: Trend analysis requires high computation. Please wait 5 seconds.");
      return;
    }

    setIsSearching(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Research and provide a concise intelligence report on the 2026 fashion forecast for: "${text}". Focus on African luxury markets.`,
        config: { tools: [{ googleSearch: {} }] }
      });
      setSearchResult(response.text || '');
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      setSources(chunks.filter(c => c.web).map(c => ({ uri: c.web?.uri || '', title: c.web?.title || 'Source' })));
    } catch (err) { console.error(err); } finally { setIsSearching(false); }
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="relative pt-32 pb-20 px-6 md:px-10 border-b border-nova-border">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <div className="flex items-center space-x-4 mb-8">
                <TrendingUp size={16} className="text-nova-accent" />
                <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-nova-accent">2026 State of the Industry</span>
              </div>
              <h1 className="font-serif text-6xl md:text-9xl tracking-tighter leading-[0.85] italic mb-12">The Nigerian Renaissance</h1>
              <p className="text-nova-gray text-lg md:text-2xl font-light leading-relaxed max-w-2xl">Architects of modern African luxury and global design dominance.</p>
            </div>
            
            <div className="w-full md:w-96 relative group">
              <input 
                type="text" 
                placeholder="2026 Trend Intel Search..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
                className="w-full bg-nova-bg border border-nova-border pl-12 pr-6 py-5 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-nova-black transition-all rounded-sm"
              />
              <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-nova-gray" />
              <button 
                onClick={handleQuery}
                disabled={isSearching}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-nova-accent hover:text-nova-black transition-colors"
              >
                {isSearching ? <RefreshCcw size={16} className="animate-spin" /> : <ArrowUpRight size={18} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {searchResult && (
        <section className="py-20 px-6 md:px-10 bg-nova-bg/30 border-b border-nova-border">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <RefreshCcw size={16} className="text-nova-accent" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-nova-black">AI Intelligence Report</h2>
            </div>
            <div className="bg-white p-12 shadow-2xl rounded-sm border border-nova-border max-w-4xl">
              <p className="text-sm md:text-base font-light leading-relaxed whitespace-pre-wrap mb-10 text-nova-gray">
                {searchResult}
              </p>
              {sources.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {sources.map((s, i) => (
                    <a key={i} href={s.uri} target="_blank" className="text-[9px] font-mono uppercase bg-nova-bg px-4 py-2 hover:bg-nova-black hover:text-white transition-all">
                      {s.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 px-6 md:px-10 max-w-[1440px] mx-auto">
        <div className="space-y-40">
          {TREND_DATA.map((item, i) => (
            <motion.div 
              key={item.rank}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row gap-20 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/5] overflow-hidden relative z-10 shadow-3xl bg-nova-bg">
                  <img 
                    src={item.image} 
                    alt={item.designer} 
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-1000 accelerate" 
                    style={{ transform: 'translateZ(0)' }}
                  />
                  <div className="absolute top-10 left-10 text-white z-20">
                     <span className="text-8xl font-serif italic opacity-30">{item.rank}</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-12 h-[1px] bg-nova-accent"></div>
                   <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-nova-accent">{item.aesthetic}</span>
                </div>
                <h2 className="font-serif text-5xl md:text-7xl mb-8">{item.designer}</h2>
                <div className="flex flex-wrap gap-2 mb-10">
                   {item.tags.map(t => (
                     <span key={t} className="px-4 py-1.5 border border-nova-border text-[9px] font-bold uppercase tracking-widest text-nova-gray">
                       {t}
                     </span>
                   ))}
                </div>
                <div className="space-y-8 max-w-lg">
                  <p className="text-nova-gray font-light leading-relaxed text-base md:text-lg">{item.description}</p>
                  <div className="p-8 bg-nova-bg/40 border-l-2 border-nova-accent">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-nova-accent block mb-4">Key 2026 Milestone</span>
                     <p className="text-xs italic leading-relaxed text-nova-black">{item.moment}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Trends;