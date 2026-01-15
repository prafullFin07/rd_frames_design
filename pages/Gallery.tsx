import React, { useState } from 'react';
import { X, ExternalLink, ZoomIn, MessageCircle } from 'lucide-react';
import { INITIAL_GALLERY, createWhatsAppLink } from '../constants';
import { GalleryItem } from '../types';
import ImageWithLoader from '../components/ImageWithLoader';

const Gallery = () => {
  // We only display the static portfolio items defined in constants.ts
  const [items] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <div className="bg-brand-lightGrey min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold serif-font text-brand-black mb-4">Our Masterpieces</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A curated collection of our finest custom frames and edits. 
            Each piece is crafted with love and precision.
          </p>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100"
            >
              {/* Image Section - Click to Open Modal */}
              <div 
                className="aspect-[4/5] overflow-hidden relative cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <ImageWithLoader 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full"
                  imageClassName="transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Search Icon Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full text-brand-black shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn size={24} />
                  </div>
                </div>
              </div>

              {/* Info & Action Section */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">{item.category}</span>
                  <h3 className="font-bold text-xl text-brand-black mt-1">{item.title}</h3>
                </div>
                
                <div className="mt-auto">
                  <a 
                    href={createWhatsAppLink(`Hi, I am interested in ordering the "${item.title}" design from your gallery.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors duration-200 shadow-sm"
                  >
                    <MessageCircle size={18} />
                    <span>Order this design</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md fade-in">
          
          {/* Close Button */}
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 z-50 text-white/70 hover:text-white transition transform hover:scale-110"
          >
            <X size={40} />
          </button>

          <div className="bg-white rounded-lg overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative">
            
            {/* Image Side */}
            <div className="w-full md:w-2/3 bg-gray-100 flex items-center justify-center p-4 relative">
               {/* Decorative border */}
               <div className="absolute inset-4 border border-brand-black/5 pointer-events-none z-10"></div>
               
               {/* Using ImageWithLoader in modal too for consistency */}
               <div className="relative w-full h-full flex items-center justify-center">
                 <ImageWithLoader 
                    src={selectedImage.src} 
                    alt={selectedImage.title} 
                    className="max-h-[50vh] md:max-h-[85vh] w-full h-full bg-transparent"
                    imageClassName="object-contain"
                    priority={true}
                 />
               </div>
            </div>

            {/* Info Side */}
            <div className="w-full md:w-1/3 p-8 flex flex-col justify-center bg-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <span className="serif-font text-6xl font-bold">RD.</span>
              </div>

              <span className="uppercase tracking-widest text-xs font-bold mb-2 text-brand-gold">
                {selectedImage.category} Collection
              </span>
              
              <h2 className="text-3xl font-bold serif-font mb-4 text-brand-black leading-tight">
                {selectedImage.title}
              </h2>
              
              <div className="w-12 h-1 bg-brand-gold mb-6"></div>

              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Love this design? We can customize this exact style with your personal photos and text.
                Available in multiple sizes and frame finishes.
              </p>

              <a 
                href={createWhatsAppLink(`Hi, I saw the design "${selectedImage.title}" in your gallery and I would like something similar.`)}
                target="_blank" 
                rel="noreferrer"
                className="bg-[#25D366] text-white py-4 px-6 rounded-lg font-bold shadow-md hover:bg-[#1ebc57] transition flex items-center justify-center gap-3 group"
              >
                <span>Order This Design</span>
                <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              
              <p className="text-center text-xs text-gray-400 mt-4">
                Clicking opens a WhatsApp chat with us.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;