
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { RefreshCcw } from 'lucide-react';

const Home = lazy(() => import('./pages/Home'));
const Studio = lazy(() => import('./pages/Studio'));
const Archive = lazy(() => import('./pages/Archive'));
const Gallery = lazy(() => import('./pages/Gallery'));
const FactoryDashboard = lazy(() => import('./pages/Dashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Directory = lazy(() => import('./pages/Directory'));
const Trends = lazy(() => import('./pages/Trends'));
const About = lazy(() => import('./pages/About'));
const Journal = lazy(() => import('./pages/Journal'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const Legal = lazy(() => import('./pages/Legal'));

const PageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-nova-bg">
    <RefreshCcw size={24} className="animate-spin text-nova-accent" />
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/factory" element={<FactoryDashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/trends" element={<Trends />} />
            <Route path="/about" element={<About />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/privacy" element={<Legal type="privacy" />} />
            <Route path="/terms" element={<Legal type="terms" />} />
          </Routes>
        </Suspense>
      </Layout>
    </HashRouter>
  );
};

export default App;
