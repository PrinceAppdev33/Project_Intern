import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import FeatureSplit from './components/FeatureSplit/FeatureSplit';
import ServicesList from './components/ServicesList/ServicesList';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FeatureSplit />
      <ServicesList />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
