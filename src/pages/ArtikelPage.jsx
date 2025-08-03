import { useState, useEffect } from 'react';
import { ChevronLeft, Camera, Calendar, MapPin } from 'lucide-react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import React from 'react';
import kegiatanData from '../data/kegiatan.json';

// Extract events from kegiatan.json
const events = Array.isArray(kegiatanData.events) ? kegiatanData.events : [];

const PhotoModal = ({ photos, currentIndex, onClose }) => {
  const [currentImg, setCurrentImg] = useState(currentIndex);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentImg > 0) setCurrentImg(currentImg - 1);
      if (e.key === 'ArrowRight' && currentImg < photos.length - 1) setCurrentImg(currentImg + 1);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentImg, photos.length, onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="relative max-w-4xl max-h-full">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl font-bold z-10"
        >
          ✕
        </button>
        <img
          src={photos[currentImg]}
          alt={`Photo ${currentImg + 1}`}
          className="max-w-full max-h-full object-contain"
        />
        {photos.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImg(Math.max(0, currentImg - 1))}
              disabled={currentImg === 0}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentImg(Math.min(photos.length - 1, currentImg + 1))}
              disabled={currentImg === photos.length - 1}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ›
            </button>
          </>
        )}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white">
          {currentImg + 1} / {photos.length}
        </div>
      </div>
    </div>
  );
};

const ArtikelPage = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  
  const navigate = useNavigate();
  const { eventSlug } = useParams();
  const location = useLocation();

  const formatTanggalRange = (start, end) => {
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  const startDate = new Date(start);
  const endDate = new Date(end);

  const sameMonth = startDate.getMonth() === endDate.getMonth();
  const sameYear = startDate.getFullYear() === endDate.getFullYear();

  if (sameMonth && sameYear) {
    return `${startDate.getDate()}–${endDate.getDate()} ${startDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`;
  } else {
    return `${startDate.toLocaleDateString('id-ID', options)} – ${endDate.toLocaleDateString('id-ID', options)}`;
  }
};


  useEffect(() => {
    // Try to find event by slug or ID
    let foundEvent = null;
    
    // If eventId is passed through location state, use it
    if (location.state?.eventId) {
      foundEvent = events.find(e => e.id === location.state.eventId);
    }
    
    // Otherwise, try to find by slug
    if (!foundEvent) {
      foundEvent = events.find(e => {
        const eventSlug = e.slug || e.title.toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .trim();
        return eventSlug === eventSlug;
      });
    }
    
    // If still not found, try to find by ID (if slug is actually an ID)
    if (!foundEvent) {
      foundEvent = events.find(e => e.id.toString() === eventSlug);
    }

    if (foundEvent) {
      setEvent(foundEvent);
    } else {
      setNotFound(true);
    }
    
    setLoading(false);
  }, [eventSlug, location.state]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: '#23246e' }}></div>
          <p className="text-gray-600">Memuat acara...</p>
        </div>
      </div>
    );
  }

  if (notFound || !event) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: '#23246e' }}>Acara Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-6">Maaf, acara yang Anda cari tidak dapat ditemukan.</p>
          <button
            onClick={() => navigate('/acara')}
            className="px-6 py-3 text-white rounded-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#23246e' }}
          >
            Kembali ke Daftar Acara
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-8">
          <button
            onClick={() => navigate('/acara')}
            className="group flex items-center space-x-2 font-medium transition-all duration-300 hover:scale-105"
            style={{ color: '#23246e' }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(165, 234, 238, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Kembali ke Daftar Acara</span>
          </button>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-80 overflow-hidden">
              <img
                src={event.photos[0]}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 100%)' }}></div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
                    <Calendar size={16} />
                    <span>{formatTanggalRange(event.startDate, event.endDate)}</span>

                  </div>
                  <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
                    <Camera size={16} />
                    <span>{event.photos.length} Foto</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">{event.title}</p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">{event.description}</p>

{[event.paragraph1, event.paragraph2, event.paragraph3, event.paragraph4, event.paragraph5]
  .filter(p => p && p.trim() !== "")
  .map((para, idx) => (
    <p key={idx} className="text-gray-700 text-base leading-relaxed mb-4">
      {para}
    </p>
))}

              {event.activities && event.activities.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold mb-6" style={{ color: '#23246e' }}>Kegiatan</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {event.activities.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 hover:scale-105"
                        style={{ backgroundColor: 'rgba(165, 234, 238, 0.1)' }}
                      >
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#23246e' }}></div>
                        <span className="font-medium" style={{ color: '#23246e' }}>{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold" style={{ color: '#23246e' }}>Galeri Foto</h2>
                  <div className="text-sm text-gray-500">{event.photos.length} foto tersedia</div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {event.photos.map((photo, index) => (
                    <div
                      key={index}
                      className="group relative cursor-pointer overflow-hidden rounded-xl aspect-square transform hover:scale-105 transition-all duration-500"
                      onClick={() => setSelectedPhoto({ photo, photos: event.photos, index })}
                      style={{ animationDelay: `${index * 0.1}s`, animation: 'fadeInUp 0.6s ease-out both' }}
                    >
                      <img
                        src={photo}
                        alt={`${event.title} - Photo ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-30 pointer-events-none flex items-center justify-center transition-all duration-300">
                        <div className="transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Camera className="text-white" size={32} />
                        </div>
                      </div>
                      <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedPhoto && (
        <PhotoModal
          photos={selectedPhoto.photos}
          currentIndex={selectedPhoto.index}
          onClose={() => setSelectedPhoto(null)}
        />
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ArtikelPage;