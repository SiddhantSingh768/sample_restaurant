import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const WHATSAPP_NUMBER = "1234567890"; // Using requested placeholder
  const encodedMessage = encodeURIComponent("Hi, I'd like to place an order/book a table.");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-2 z-50 flex items-center justify-center animate-bounce"
    >
      <MessageCircle size={32} />
    </a>
  );
};

export default WhatsAppButton;
