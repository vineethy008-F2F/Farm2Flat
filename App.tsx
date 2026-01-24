
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { Logo } from './components/Logo';
import { ThinkingAssistant } from './components/ThinkingAssistant';
import { PRODUCTS } from './constants';
import { Community, Product, CartItem } from './types';

const App: React.FC = () => {
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All', 
    'Essential Veggies', 
    'Rooted Veggies', 
    'Leafy Greens', 
    'Gourds & Pods', 
    'Fruits', 
    'Dairy'
  ];

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, subscription: 'Once' }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleSub = (id: string, type: CartItem['subscription']) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, subscription: type } : item
    ));
  };

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const cartItemNames = cartItems.map(item => item.name);

  return (
    <div className="min-h-screen font-sans selection:bg-leaf/30">
      <Header 
        selectedCommunity={selectedCommunity} 
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero Slider */}
        <Hero />

        {/* Category Filter */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-forest mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-leaf rounded-full"></span>
            Fresh from the Farm
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-bold transition-all whitespace-nowrap border-2 ${
                  activeCategory === cat 
                  ? 'bg-leaf text-white border-leaf shadow-xl shadow-leaf/20 -translate-y-1' 
                  : 'bg-white text-forest border-gray-100 hover:border-leaf/30 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onAddToCart={addToCart} 
            />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-20 text-center opacity-40">
              <p className="text-xl font-bold text-forest">More fresh arrivals coming in tomorrow's batch!</p>
            </div>
          )}
        </section>

        {/* Community Feature Section */}
        <section className="mt-20 bg-forest rounded-[40px] p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-leaf/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Hyderabad's First Batch Delivery Service.</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                By delivering to entire societies at once, we eliminate expensive logistics and pass those 100% savings directly to you. Since 2025, we've been shortening the distance from farm to flat.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10">
                  <span className="block text-2xl font-black text-harvest">₹4.2 Lakhs</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Total Community Savings</span>
                </div>
                <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10">
                  <span className="block text-2xl font-black text-harvest">75+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Local Farmers Linked</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl text-forest shadow-2xl max-w-sm w-full">
              <h4 className="font-black text-xl mb-4">Refer Your Neighbor</h4>
              <p className="text-sm text-gray-500 mb-6">Unlock a ₹50 discount for both you and your neighbor when they place their first order in {selectedCommunity?.name || 'your society'}.</p>
              <button className="w-full bg-forest text-white font-black py-4 rounded-2xl hover:bg-leaf transition-all shadow-lg shadow-forest/20">
                Share Link on WhatsApp
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-gray-100 pt-12 text-center">
          <div className="mb-6">
            <Logo showText={true} className="flex-row justify-center gap-4" />
          </div>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mb-8">
            Farm2Flat is a mission-driven platform connecting the urban residents of Hyderabad with the hard-working farmers of Telangana.
          </p>
          <div className="flex justify-center gap-8 text-forest font-bold text-sm mb-8">
            <a href="#" className="hover:text-leaf transition-colors">Our Farmers</a>
            <a href="#" className="hover:text-leaf transition-colors">Purity Labs</a>
            <a href="#" className="hover:text-leaf transition-colors">Society Login</a>
            <a href="#" className="hover:text-leaf transition-colors">Privacy</a>
          </div>
          <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">
            © 2025 Farm2Flat Technologies • Freshness Delivered Daily
          </p>
        </footer>

        {/* AI Thinking Assistant */}
        <ThinkingAssistant cartItems={cartItemNames} />

        {/* Floating WhatsApp Support */}
        <a 
          href="https://wa.me/91XXXXXXXXXX" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-30 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group border-4 border-white"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.5540 .004c.005 6.55 5.34 11.89 11.89 11.89 2.096 0 4.14-.548 5.943-1.587L24 23.943l-1.652-6.304a11.83 11.83 0 001.583-5.747C23.93 5.336 18.595 0 12.05 0z" />
          </svg>
        </a>

        {/* Global Cart Drawer */}
        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQty={updateQty}
          onToggleSubscription={toggleSub}
        />
      </main>
    </div>
  );
};

export default App;
