import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <img
        src={event.photos[0]}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{event.date}</p>
        <p className="text-gray-600 mb-4">{event.description.substring(0, 100)}...</p>
        <Link
          to="/acara"
          className="text-green-600 hover:text-green-700 font-medium flex items-center space-x-1"
        >
          <span>Lihat Detail</span>
          <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default EventCard;