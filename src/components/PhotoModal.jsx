import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

const PhotoModal = ({ onClose, photos, currentIndex }) => {
    // const PhotoModal = ({ photo, onClose, photos, currentIndex }) => {
  const [index, setIndex] = useState(currentIndex);

  const nextPhoto = () => {
    setIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div className="relative max-w-4xl max-h-full p-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
        >
          <X size={24} />
        </button>
        <button
          onClick={prevPhoto}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextPhoto}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
        >
          <ChevronRight size={24} />
        </button>
        <img
          src={photos[index]}
          alt={`Photo ${index + 1}`}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    </div>
  );
};

export default PhotoModal;