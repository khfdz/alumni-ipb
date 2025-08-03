import { Calendar, Camera, MapPin, Users } from 'lucide-react';
import React from 'react';

const AcaraCard = ({ event, viewMode, onEventClick, index }) => {
  return (
    <div 
      className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 ${
        viewMode === 'list' ? 'flex' : ''
      }`}
      style={{
        animationDelay: `${index * 0.1}s`,
        animation: 'fadeInUp 0.6s ease-out both'
      }}
    >
      <div className={`relative ${viewMode === 'list' ? 'w-1/3 flex-shrink-0' : ''}`}>
        <img
          src={event.photos[0]}
          alt={event.title}
          className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
            viewMode === 'list' ? 'h-full' : 'h-64'
          }`}
        />
        <div className="absolute top-4 right-4 rounded-full text-white px-3 py-1 text-sm flex items-center space-x-1" style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <Camera size={14} />
          <span>{event.photos.length}</span>
        </div>
        
        {/* Hover overlay */}
   
      </div>
      
      <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-2xl font-bold group-hover:text-opacity-80 transition-colors duration-300" style={{ color: '#23246e' }}>
            {event.title}
          </h3>
        </div>
        
        <div className="flex flex-wrap gap-3 text-gray-600 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar size={16} />
            <span>{event.date}</span>
          </div>
          {event.location && (
            <div className="flex items-center space-x-2">
              <MapPin size={16} />
              <span>{event.location}</span>
            </div>
          )}
          {event.participants && (
            <div className="flex items-center space-x-2">
              <Users size={16} />
              <span>{event.participants} peserta</span>
            </div>
          )}
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-3">{event.description}</p>
        
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {event.activities.slice(0, viewMode === 'list' ? 6 : 4).map((activity, actIndex) => (
              <span
                key={actIndex}
                className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: 'rgba(35, 36, 110, 0.1)', color: '#23246e' }}
              >
                {activity}
              </span>
            ))}
            {event.activities.length > (viewMode === 'list' ? 6 : 4) && (
              <span className="px-3 py-1 rounded-full text-xs font-medium text-gray-500">
                +{event.activities.length - (viewMode === 'list' ? 6 : 4)} lainnya
              </span>
            )}
          </div>
        </div>
        
        <button
          onClick={() => onEventClick(event)}
          className="w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 hover:shadow-lg"
          style={{ backgroundColor: '#23246e', color: 'white' }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#373986';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#23246e';
          }}
        >
          <Camera size={16} />
          <span>Lihat Galeri</span>
        </button>
      </div>
    </div>
  );
};

export default AcaraCard;