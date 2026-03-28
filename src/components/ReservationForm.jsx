import React, { useState } from 'react';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2',
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const txt = `Hi! I would like to reserve a table.\n\nName: ${formData.name}\nDate: ${formData.date}\nTime: ${formData.time}\nParty Size: ${formData.guests}`;
    const url = `https://wa.me/1234567890?text=${encodeURIComponent(txt)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="reservation" className="py-20 px-6 max-w-4xl mx-auto border-t border-white/5">
      <div className="glass-card p-10 md:p-14 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-4xl font-display font-bold text-white mb-4">Book a <span className="text-primary">Table</span></h2>
          <p className="text-gray-400">Reserve your spot and skip the waitlist.</p>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">Full Name</label>
            <input 
              required
              type="text" 
              name="name"
              placeholder="John Doe"
              className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">Party Size</label>
            <select 
              name="guests"
              className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none"
              value={formData.guests}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5, 6, "7+"].map(num => (
                <option key={num} value={num} className="bg-surface">{num} People</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">Date</label>
            <input 
              required
              type="date" 
              name="date"
              className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">Time</label>
            <input 
              required
              type="time" 
              name="time"
              className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              value={formData.time}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2 mt-4 text-center">
            <button type="submit" className="btn-primary w-full md:w-auto px-12 py-4 text-lg">
              Confirm Reservation
            </button>
            <p className="text-xs text-gray-500 mt-4">You will be redirected to WhatsApp to finalize the booking.</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ReservationForm;
