import React from 'react';
import Hero from './components/Hero';
import Menu from './components/Menu';
import ReservationForm from './components/ReservationForm';
import Location from './components/Location';
import Reviews from './components/Reviews';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden selection:bg-primary/30 selection:text-white">
      {/* Navbar (fixed) */}
      <nav className="fixed w-full z-50 glass-nav">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded bg-primary flex items-center justify-center text-sm">D</span>
            Delhi Spice
          </a>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#reservation" className="hover:text-primary transition-colors">Reservations</a>
            <a href="#reviews" className="hover:text-primary transition-colors">Reviews</a>
            <a href="#location" className="hover:text-primary transition-colors">Location</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Menu />
        <ReservationForm />
        <Reviews />
        <Location />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 mt-10">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Delhi Spice. All rights reserved.</p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

export default App;
