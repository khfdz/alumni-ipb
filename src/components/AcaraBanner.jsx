import { useState, useEffect, useRef } from 'react';
import { Camera, Play, Pause } from 'lucide-react';
import React from 'react';

const AcaraBanner = ({ events }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const slideInterval = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-slide for hero carousel
  useEffect(() => {
    if (isAutoPlay && events.length > 0) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % Math.min(events.length, 3));
      }, 4000);
    }
    return () => clearInterval(slideInterval.current);
  }, [isAutoPlay, events.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 5000);
  };

  return (
    <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #23246e 0%, #2d2f7a 50%, #373986 100%)' }}>
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      
      {/* Background Carousel */}
      <div className="absolute inset-0">
        {events.slice(0, 3).map((event, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-30' : 'opacity-0'
            }`}
          >
            <img
              src={event.photos[0]}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(35, 36, 110, 0.8) 0%, rgba(45, 47, 122, 0.6) 100%)' }}></div>
          </div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative max-w-6xl mx-auto px-4 py-24 text-center">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center rounded-full px-6 py-2 mb-6" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)', backdropFilter: 'blur(8px)' }}>
            <Camera className="mr-2" size={20} style={{ color: '#a5eaee' }} />
            <span className="font-medium" style={{ color: '#a5eaee' }}>Dokumentasi Kegiatan</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Kegiatan &
            <span className="block" style={{ color: '#a5eaee' }}>Acara Kami</span>
          </h1>
          
          <p className="text-xl mb-8 max-w-3xl mx-auto" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Jelajahi momen-momen berharga dari berbagai kegiatan dan acara Alumni IPB Karawang
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{events.length}+</div>
              <div className="text-sm" style={{ color: '#a5eaee' }}>Total Acara</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{events.reduce((acc, event) => acc + event.photos.length, 0)}+</div>
              <div className="text-sm" style={{ color: '#a5eaee' }}>Foto Tersimpan</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">5+</div>
              <div className="text-sm" style={{ color: '#a5eaee' }}>Tahun Aktif</div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {events.slice(0, 3).map((_, index) => (
            <button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'scale-125' : 'opacity-50'
              }`}
              style={{ backgroundColor: '#a5eaee' }}
            />
          ))}
        </div>

        {/* Auto-play Control */}
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="absolute bottom-8 right-8 p-3 rounded-full transition-all duration-300 hover:scale-110"
          style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)', backdropFilter: 'blur(8px)' }}
        >
          {isAutoPlay ? 
            <Pause size={20} style={{ color: '#a5eaee' }} /> : 
            <Play size={20} style={{ color: '#a5eaee' }} />
          }
        </button>
      </div>
    </div>
  );
};

export default AcaraBanner;