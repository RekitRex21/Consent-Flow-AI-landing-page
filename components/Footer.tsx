import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 border-t-2 border-black mt-auto bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono font-medium text-gray-500 uppercase tracking-wider">
        <div className="mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} ConsentFlow AI. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-black transition-colors">Twitter</a>
          <a href="#" className="hover:text-black transition-colors">Discord</a>
          <a href="#" className="hover:text-black transition-colors">Privacy</a>
          <a href="#" className="hover:text-black transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;