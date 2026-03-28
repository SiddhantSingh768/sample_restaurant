import React, { useState } from 'react';
import { Leaf, Flame } from 'lucide-react';

const menuData = [
  {
    category: "Starters",
    items: [
      { id: 1, name: "Chandni Chowk Aloo Tikki", price: "₹200", desc: "Crispy potato patties topped with sweet and spicy chutneys", tags: ["Veg"], image: "/aloo_tikki.png" },
      { id: 2, name: "Purani Dilli Chicken Tikka", price: "₹350", desc: "Char-grilled boneless chicken marinated in authentic Jama Masjid spices", tags: ["Non-Veg", "Spicy"], image: "/chicken_tikka.png" },
    ]
  },
  {
    category: "Mains",
    items: [
      { id: 3, name: "Butter Chicken", price: "₹450", desc: "Creamy orange tomato gravy with char-grilled chicken", tags: ["Non-Veg", "Best Seller"], image: "/butter_chicken.png" },
      { id: 4, name: "Delhi Style Rajma Chawal", price: "₹300", desc: "Signature tender kidney beans cooked overnight, served with basmati rice", tags: ["Veg"] },
    ]
  },
  {
    category: "Drinks",
    items: [
      { id: 5, name: "Masala Chai", price: "₹80", desc: "Classic Indian tea brewed with cardamom, ginger, and cloves", tags: ["Veg"] },
      { id: 6, name: "Mango Lassi", price: "₹150", desc: "Traditional sweet yogurt and fresh mango pulp drink", tags: ["Veg", "Sweet"] },
    ]
  }
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Mains");

  return (
    <section id="menu" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Our <span className="text-primary">Menu</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto">Discover a curated selection of irresistible local favorites and exotic modern twists.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {menuData.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeCategory === cat.category
                ? 'bg-primary text-white shadow-lg shadow-primary/40'
                : 'bg-surface text-gray-300 hover:bg-surface/70 border border-white/5'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {menuData
          .find((d) => d.category === activeCategory)
          ?.items.map((item) => (
            <div key={item.id} className="glass-card p-6 flex items-start gap-5">
              {item.image && (
                <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden shadow-lg border border-white/10 hidden sm:block">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform hover:scale-110" />
                </div>
              )}
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold font-display text-white">{item.name}</h3>
                  <span className="text-primary font-bold text-lg">{item.price}</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-3">
                  {item.desc}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="flex items-center text-xs font-semibold px-2 py-1 rounded bg-black/40 text-gray-300 border border-white/5">
                      {tag === "Veg" && <Leaf size={12} className="text-green-500 mr-1" />}
                      {tag === "Spicy" && <Flame size={12} className="text-red-500 mr-1" />}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default Menu;
