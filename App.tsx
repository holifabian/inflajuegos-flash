
import React, { useState, useEffect } from 'react';
import { Product } from './types';
import { StorageService } from './services/storage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(StorageService.getProducts());
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Home products={products} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
