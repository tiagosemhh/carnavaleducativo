
import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Offers from './components/Offers';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-transparent">
      <Hero />
      <Features />
      <Offers />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
