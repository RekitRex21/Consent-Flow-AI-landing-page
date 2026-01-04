import React from 'react';
import { Shield, Database, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CREATOR_LINK = "https://forms.gle/V1X5eR9Mf5NXHLQY9";
const DEV_LINK = "https://forms.gle/r36SPYdCBLeCeM1f9";

const ActionSplit: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12">
        
        {/* Creator Column */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-start items-start py-8 md:py-0 pr-0 md:pr-8 border-b-2 md:border-b-0 md:border-r-0 border-black/10 md:border-transparent"
        >
          <div className="mb-6 relative">
            <div className="w-12 h-12 bg-volt border border-black flex items-center justify-center">
               <Shield className="w-6 h-6 text-black stroke-[1.5]" />
            </div>
          </div>
          
          <h3 className="text-2xl font-black uppercase tracking-tight mb-2">For Creators</h3>
          <p className="text-gray-600 mb-8 max-w-sm text-sm leading-relaxed">
            Upload content, set royalties, and track usage on the ledger.
            Ensure your intellectual property is respected by AI models.
          </p>

          <a 
            href={CREATOR_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-2 font-mono font-bold text-sm tracking-wide uppercase hover:bg-volt px-2 py-1 -ml-2 transition-colors duration-200"
          >
            <span>Start Monetizing</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Developer Column - Dark Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative bg-black text-white p-8 md:p-10 flex flex-col justify-between min-h-[300px] shadow-[8px_8px_0px_0px_rgba(212,255,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(212,255,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
        >
          <div>
            <div className="mb-6 w-12 h-12 border border-white/30 rounded-full flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            
            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">For Developers</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Access clean, consented datasets with unified API keys.
              Build models without legal risk or copyright infringement.
            </p>
          </div>

          <div className="mt-8">
            <a 
              href={DEV_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-2 font-mono font-bold text-sm tracking-wide uppercase border-b border-white pb-1 hover:text-volt hover:border-volt transition-colors"
            >
              <span>Get API Keys</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ActionSplit;