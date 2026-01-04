import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ActionSplit from './components/ActionSplit';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-offwhite text-black font-sans selection:bg-volt selection:text-black flex flex-col">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Hero />
        <ActionSplit />
      </main>
      <Footer />
    </div>
  );
};

export default App;