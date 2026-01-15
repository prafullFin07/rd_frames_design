import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SERVICES, createWhatsAppLink } from '../constants';
import { Service } from '../types';
import ImageWithLoader from '../components/ImageWithLoader';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const [selectedSize, setSelectedSize] = useState(service.availableSizes ? service.availableSizes[0] : '');

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <div className="h-64 relative group">
        <ImageWithLoader 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full"
          imageClassName="transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-brand-black px-3 py-1 text-sm font-bold rounded-full z-20 shadow-sm">
          Starts at {service.priceStart}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold mb-3 serif-font text-brand-black">{service.title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed flex-grow">{service.description}</p>
        
        {/* Size Selection */}
        {service.availableSizes && service.availableSizes.length > 0 && (
          <div className="mb-6">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
              Select Size
            </label>
            <div className="relative">
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent appearance-none cursor-pointer"
              >
                {service.availableSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        )}

        <a 
          href={createWhatsAppLink(`Hi, I am interested in your ${service.title} service.${selectedSize ? ` Size: ${selectedSize}.` : ''}`)}
          target="_blank" 
          rel="noreferrer"
          className="w-full bg-brand-lightGrey text-brand-black hover:bg-brand-gold hover:text-white py-4 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center gap-2 mt-auto"
        >
          Book Now on WhatsApp <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
};

const Services = () => {
  return (
    <div className="bg-white min-h-screen pb-20">
       <div className="bg-brand-black text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold serif-font mb-4">Our Services</h1>
        <p className="text-gray-400 max-w-2xl mx-auto px-4">Choose the perfect gift for your loved ones.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;