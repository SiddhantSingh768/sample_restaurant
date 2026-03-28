import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-20 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Find <span className="text-primary">Us</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto">Drop by for an unforgettable culinary experience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Exterior Photo */}
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/5 h-full min-h-[400px]">
          <img src="/restro_exterior.png" alt="Delhi Spice Exterior" className="w-full h-full object-cover" />
        </div>

        {/* Contact Info */}
        <div className="glass-card p-8 flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="text-primary" />
            </div>
            <div>
              <h4 className="text-xl font-display font-bold text-white mb-2">Location</h4>
              <p className="text-gray-400">Shop No. 14, Inner Circle,<br />Connaught Place, New Delhi 110001</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Phone className="text-primary" />
            </div>
            <div>
              <h4 className="text-xl font-display font-bold text-white mb-2">Contact</h4>
              <p className="text-gray-400">+1 (555) 123-4567<br />hello@restaurant.local</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Clock className="text-primary" />
            </div>
            <div>
              <h4 className="text-xl font-display font-bold text-white mb-2">Hours</h4>
              <p className="text-gray-400">Mon-Thu: 11:00 AM - 10:00 PM<br />Fri-Sun: 11:00 AM - 11:30 PM</p>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/5 h-80 md:h-full min-h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112061.09262708304!2d77.10091605380598!3d28.627341852575294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Embedded Location"
            style={{ filter: "invert(90%) hue-rotate(180deg) opacity(0.8)" }} // Dark mode map hack
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Location;
