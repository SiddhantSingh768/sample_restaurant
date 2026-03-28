import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-screen flex border-b border-white/5 items-center justify-center overflow-hidden" id="home">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/hero.png')",
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        {/* Gradient overlay for blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 px-6 mx-auto flex flex-col items-center text-center fade-in-up">
        <span className="text-primary font-bold tracking-wider uppercase mb-4 text-sm stagger-1">
          Welcome to the finest experience
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight stagger-2">
          Taste the <span className="text-primary">Elegance</span> <br /> of Delhi's Flavors
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 stagger-3 shadow-sm">
          A perfect blend of cozy ambiance, premium culinary craftsmanship, and an unforgettable Delhi dining vibe. Ready to indulge?
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 stagger-3">
          <a href="#menu" className="btn-primary text-lg">
            View Menu
          </a>
          <a href="#reservation" className="bg-transparent border border-white hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-1">
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
