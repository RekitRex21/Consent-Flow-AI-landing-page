import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b-2 border-black bg-offwhite sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <div className="w-6 h-6 bg-volt border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:translate-y-0.5 hover:shadow-none"></div>
            <span className="font-mono font-bold text-lg tracking-tight">CONSENTFLOW_AI</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-12">
            <a href="#" className="font-mono text-sm font-bold tracking-widest hover:bg-volt px-2 py-1 transition-colors">MANIFESTO</a>
            <a href="#" className="font-mono text-sm font-bold tracking-widest hover:bg-volt px-2 py-1 transition-colors">PRICING</a>
            <a href="#" className="font-mono text-sm font-bold tracking-widest hover:bg-volt px-2 py-1 transition-colors">DOCS</a>
          </div>

          {/* Sign In / CTA */}
          <div className="hidden md:flex items-center">
            <a href="#" className="text-sm font-medium hover:underline underline-offset-4">Sign In</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-volt transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t-2 border-black bg-offwhite overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              <a href="#" className="font-mono font-bold hover:bg-volt inline-block w-max px-2">MANIFESTO</a>
              <a href="#" className="font-mono font-bold hover:bg-volt inline-block w-max px-2">PRICING</a>
              <a href="#" className="font-mono font-bold hover:bg-volt inline-block w-max px-2">DOCS</a>
              <div className="h-px bg-black w-full my-2"></div>
              <a href="#" className="font-medium hover:underline w-max">Sign In</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;