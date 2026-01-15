import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Heart, Award, Users } from 'lucide-react';
import { createWhatsAppLink, REVIEWS, SERVICES } from '../constants';
import ImageWithLoader from '../components/ImageWithLoader';

const Home = () => {
  const featuredServices = SERVICES.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center bg-brand-black overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithLoader 
            src="https://picsum.photos/id/433/1920/1080"
            alt="Beautiful Frames"
            className="w-full h-full"
            imageClassName="opacity-40" // This works because ImageWithLoader appends it after opacity-100 logic
            priority={true}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10"></div>
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 serif-font leading-tight">
            Turn Your Memories into <span className="text-brand-gold italic">Beautiful Frames</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Premium customized photo frames and editing services designed to capture your most cherished moments forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={createWhatsAppLink("Hi! I would like to order a customized frame.")}
              target="_blank"
              rel="noreferrer"
              className="bg-brand-gold text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-brand-darkGold transition shadow-lg flex items-center justify-center gap-2"
            >
              Order on WhatsApp <ArrowRight size={20} />
            </a>
            <Link 
              to="/gallery" 
              className="px-8 py-4 rounded-md font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-brand-black transition flex items-center justify-center"
            >
              View Designs
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 border border-gray-100 rounded-lg hover:shadow-md transition">
              <Award className="mx-auto text-brand-gold mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Best Quality</h3>
              <p className="text-gray-500 text-sm">Premium materials used</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-lg hover:shadow-md transition">
              <Heart className="mx-auto text-brand-gold mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Customized</h3>
              <p className="text-gray-500 text-sm">Tailored to your needs</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-lg hover:shadow-md transition">
              <Users className="mx-auto text-brand-gold mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">50+ Clients</h3>
              <p className="text-gray-500 text-sm">Happy customers</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-lg hover:shadow-md transition">
              <Truck className="mx-auto text-brand-gold mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-gray-500 text-sm">Safe & Secure shipping</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-20 bg-brand-lightGrey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 serif-font">Our Top Collections</h2>
            <div className="w-20 h-1 bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <Link to="/services" key={service.id} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithLoader 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full"
                    imageClassName="transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition z-10"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-gold transition">{service.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-block border-b-2 border-brand-black pb-1 font-semibold hover:text-brand-gold hover:border-brand-gold transition">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12 serif-font">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-gray-50 p-8 rounded-lg">
                <div className="flex justify-center text-brand-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{review.text}"</p>
                <h4 className="font-bold text-brand-black">- {review.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;