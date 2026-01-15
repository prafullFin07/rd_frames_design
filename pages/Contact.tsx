import React, { useState } from 'react';
import { Phone, Instagram, Send } from 'lucide-react';
import { createWhatsAppLink, WHATSAPP_NUMBER, INSTAGRAM_HANDLE } from '../constants';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Since there is no backend, we redirect to WhatsApp with the form content
    const msg = `Name: ${formData.name}\nMessage: ${formData.message}`;
    window.open(createWhatsAppLink(msg), '_blank');
  };

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold serif-font mb-4">Get in Touch</h1>
          <p className="text-gray-500">Have a question or want to place a custom order?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Direct Contact Info */}
          <div className="space-y-8">
            <div className="bg-brand-lightGrey p-8 rounded-xl">
              <h3 className="font-bold text-xl mb-6">Contact Info</h3>
              
              <div className="space-y-6">
                <a 
                  href={createWhatsAppLink("Hi")}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-brand-black hover:text-brand-gold transition group"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                    <Phone size={24} className="text-brand-black" />
                  </div>
                  <span className="font-medium text-lg">+{WHATSAPP_NUMBER}</span>
                </a>

                <a 
                  href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-brand-black hover:text-brand-gold transition group"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                    <Instagram size={24} className="text-brand-black" />
                  </div>
                  <span className="font-medium text-lg">@{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Simple Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition resize-none"
                  placeholder="Tell us what you need..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-black text-white py-4 rounded-lg font-bold hover:bg-brand-gold transition duration-300 flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
              <p className="text-xs text-center text-gray-400">
                This will open WhatsApp with your message.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;