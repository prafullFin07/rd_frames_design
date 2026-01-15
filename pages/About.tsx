import React from 'react';
import { Heart, ShieldCheck, PenTool } from 'lucide-react';
import { createWhatsAppLink } from '../constants';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-brand-lightGrey py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold serif-font mb-4">Our Story</h1>
        <p className="text-gray-600 max-w-2xl mx-auto px-4">Creating timeless memories, one frame at a time.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-brand-gold rounded-lg z-0"></div>
            <img 
              src="https://picsum.photos/id/342/800/1000" 
              alt="Crafting frames" 
              className="relative z-10 rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6 serif-font">Why RD Frame Design Exists</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                We believe that every photograph holds a story, an emotion, and a moment that deserves to be preserved beautifully. 
                RD Frame Design started as a small passion project on Instagram to help couples and families turn their digital memories 
                into tangible art.
              </p>
              <br />
              <p className="text-gray-600 leading-relaxed text-lg">
                Today, we have served over 50+ happy clients, delivering customized frames for weddings, birthdays, and anniversaries. 
                We don't just sell frames; we package emotions.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-lightGrey rounded-full flex items-center justify-center text-brand-gold">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Uncompromised Quality</h3>
                  <p className="text-gray-500 text-sm">We use premium wood, glass, and printing materials.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-lightGrey rounded-full flex items-center justify-center text-brand-gold">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Personal Care</h3>
                  <p className="text-gray-500 text-sm">Every order is handled with love and packed securely.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-lightGrey rounded-full flex items-center justify-center text-brand-gold">
                  <PenTool size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Customization Focus</h3>
                  <p className="text-gray-500 text-sm">You dream it, we design it. Fully personalized layouts.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href={createWhatsAppLink("Hi, I read your story and would like to order.")}
                target="_blank" 
                rel="noreferrer"
                className="inline-block bg-brand-black text-white px-8 py-3 rounded hover:bg-brand-gold transition duration-300"
              >
                Start Your Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;