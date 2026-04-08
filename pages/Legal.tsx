
import React from 'react';
import { motion } from 'framer-motion';

interface LegalProps {
  type: 'privacy' | 'terms';
}

const Legal: React.FC<LegalProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';

  return (
    <div className="max-w-[800px] mx-auto px-6 py-12 md:py-24">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-nova-accent mb-8 block">Legal</span>
        <h1 className="font-serif text-4xl md:text-6xl tracking-tighter mb-16">{title}</h1>
        
        <div className="prose prose-sm prose-nova max-w-none text-nova-gray space-y-8 font-light leading-relaxed">
          <section>
            <h3 className="text-nova-black font-bold text-xs uppercase tracking-widest mb-4">1. Overview</h3>
            <p>
              Welcome to Atelier Nova. We are committed to protecting your intellectual property and personal data. This document outlines our practices regarding information management and service usage.
            </p>
          </section>

          <section>
            <h3 className="text-nova-black font-bold text-xs uppercase tracking-widest mb-4">2. Data Sovereignty</h3>
            <p>
              Your designs and technical specifications remain your exclusive property. We utilize advanced encryption to ensure that your creative vision is accessible only to you and authorized factory partners.
            </p>
          </section>

          <section>
            <h3 className="text-nova-black font-bold text-xs uppercase tracking-widest mb-4">3. AI Training Disclosure</h3>
            <p>
              While our agent, Nova, uses generative intelligence to assist in design, we do not train our foundational models on private user-generated blueprints without explicit, written consent.
            </p>
          </section>

          <section>
            <h3 className="text-nova-black font-bold text-xs uppercase tracking-widest mb-4">4. Production Liability</h3>
            <p>
              Atelier Nova provides technical engineering tools. While we facilitate connections to verified manufacturing partners, final production quality and liability are managed through our standard Service Level Agreements (SLA) with each factory.
            </p>
          </section>

          <section>
            <h3 className="text-nova-black font-bold text-xs uppercase tracking-widest mb-4">5. Contact</h3>
            <p>
              For legal inquiries, please reach out to our compliance department at legal@ateliernova.com.
            </p>
          </section>
        </div>
        
        <div className="mt-20 pt-8 border-t border-nova-border text-[10px] font-mono uppercase tracking-widest opacity-40 text-center">
          Last Updated: January 01, 2025
        </div>
      </motion.div>
    </div>
  );
};

export default Legal;
