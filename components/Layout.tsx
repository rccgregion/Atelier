import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navigation from './Navigation';
import MusicConsole from './MusicConsole';
import { clsx } from 'clsx';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isStudio = location.pathname === '/studio';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-nova-bg overflow-hidden">
      <Navigation />
      <main className={clsx("flex-grow flex flex-col", !isHome && "pt-[72px] md:pt-[88px]")}>
        {children}
      </main>

      {/* Persistent Audio Environment */}
      <MusicConsole />
      
      {!isStudio && (
        <footer className="border-t border-nova-border py-12 px-10 bg-white">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-serif text-2xl mb-4 uppercase tracking-tighter">Atelier Nova</h3>
              <p className="text-nova-gray text-sm max-w-sm leading-relaxed">
                Digitizing the craftsmanship of high fashion. From first sketch to global production, we provide the tools for the next generation of fashion engineers.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-nova-gray">
                <li><Link to="/studio" className="hover:text-nova-black transition-colors">Studio Engine</Link></li>
                <li><Link to="/factory" className="hover:text-nova-black transition-colors">Factory Connect</Link></li>
                <li><Link to="/analytics" className="hover:text-nova-black transition-colors">Fabric Sourcing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-nova-gray">
                <li><Link to="/about" className="hover:text-nova-black transition-colors">About</Link></li>
                <li><Link to="/journal" className="hover:text-nova-black transition-colors">Journal</Link></li>
                <li><Link to="/sustainability" className="hover:text-nova-black transition-colors">Sustainability</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto mt-12 pt-8 border-t border-nova-border flex justify-between items-center text-[10px] uppercase tracking-widest text-nova-gray">
            <span>&copy; 2026 Atelier Nova. All rights reserved.</span>
            <div className="flex space-x-6">
              <Link to="/privacy" className="hover:text-nova-black">Privacy</Link>
              <Link to="/terms" className="hover:text-nova-black">Terms</Link>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;