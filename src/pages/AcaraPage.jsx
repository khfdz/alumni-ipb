// import { useState, useEffect } from 'react';
// import { ChevronLeft, Camera, Calendar, MapPin, Search } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import React from 'react';
// import AcaraBanner from '../components/AcaraBanner';
// import AcaraFilter from '../components/AcaraFilter';
// import AcaraCard from '../components/AcaraCard';
// import kegiatanData from '../data/kegiatan.json';

// // Extract events from kegiatan.json
// const events = Array.isArray(kegiatanData.events) ? kegiatanData.events : [];

// const PhotoModal = ({ photos, currentIndex, onClose }) => {
//   const [currentImg, setCurrentImg] = useState(currentIndex);

//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (e.key === 'Escape') onClose();
//       if (e.key === 'ArrowLeft' && currentImg > 0) setCurrentImg(currentImg - 1);
//       if (e.key === 'ArrowRight' && currentImg < photos.length - 1) setCurrentImg(currentImg + 1);
//     };

//     window.addEventListener('keydown', handleKeyPress);
//     return () => window.removeEventListener('keydown', handleKeyPress);
//   }, [currentImg, photos.length, onClose]);

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
//       <div className="relative max-w-4xl max-h-full">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl font-bold z-10"
//         >
//           ✕
//         </button>
//         <img
//           src={photos[currentImg]}
//           alt={`Photo ${currentImg + 1}`}
//           className="max-w-full max-h-full object-contain"
//         />
//         <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white">
//           {currentImg + 1} / {photos.length}
//         </div>
//       </div>
//     </div>
//   );
// };

// const AcaraPage = () => {
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   const [selectedPhoto, setSelectedPhoto] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [viewMode, setViewMode] = useState('grid');
//   const navigate = useNavigate();

//   const filteredEvents = events.filter(event => {
//     const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesSearch;
//   });

//   return (
//     <div className="min-h-screen bg-white">
//       <AcaraBanner events={events} />

//       <div className="max-w-6xl mx-auto px-4 py-16">
//         {selectedEvent ? (
//           <div className="space-y-8">
//             <button
//               onClick={() => setSelectedEvent(null)}
//               className="group flex items-center space-x-2 font-medium transition-all duration-300 hover:scale-105"
//               style={{ color: '#23246e' }}
//               onMouseEnter={(e) => {
//                 e.target.style.backgroundColor = 'rgba(165, 234, 238, 0.1)';
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.backgroundColor = 'transparent';
//               }}
//             >
//               <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
//               <span>Kembali ke Daftar Acara</span>
//             </button>

//             <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//               <div className="relative h-80 overflow-hidden">
//                 <img
//                   src={selectedEvent.photos[0]}
//                   alt={selectedEvent.title}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 100%)' }}></div>

//                 <div className="absolute bottom-6 left-6 right-6 text-white">
//                   <h2 className="text-4xl font-bold mb-4">{selectedEvent.title}</h2>
//                   <div className="flex flex-wrap gap-4 text-sm">
//                     <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
//                       <Calendar size={16} />
//                       <span>{selectedEvent.date}</span>
//                     </div>
//                     <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
//                       <Camera size={16} />
//                       <span>{selectedEvent.photos.length} Foto</span>
//                     </div>
//                     {selectedEvent.location && (
//                       <div className="flex items-center space-x-2 bg-black bg-opacity-30 rounded-full px-4 py-2" style={{ backdropFilter: 'blur(8px)' }}>
//                         <MapPin size={16} />
//                         <span>{selectedEvent.location}</span>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-8">
//                 <p className="text-gray-700 text-lg leading-relaxed mb-8">{selectedEvent.description}</p>

//                 <div className="mb-8">
//                   <h3 className="text-2xl font-bold mb-6" style={{ color: '#23246e' }}>Kegiatan</h3>
//                   <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
//                     {selectedEvent.activities.map((activity, index) => (
//                       <div
//                         key={index}
//                         className="flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 hover:scale-105"
//                         style={{ backgroundColor: 'rgba(165, 234, 238, 0.1)' }}
//                       >
//                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#23246e' }}></div>
//                         <span className="font-medium" style={{ color: '#23246e' }}>{activity}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex items-center justify-between mb-6">
//                     <h3 className="text-2xl font-bold" style={{ color: '#23246e' }}>Galeri Foto</h3>
//                     <div className="text-sm text-gray-500">{selectedEvent.photos.length} foto tersedia</div>
//                   </div>

//                   <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                     {selectedEvent.photos.map((photo, index) => (
//                       <div
//                         key={index}
//                         className="group relative cursor-pointer overflow-hidden rounded-xl aspect-square transform hover:scale-105 transition-all duration-500"
//                         onClick={() => setSelectedPhoto({ photo, photos: selectedEvent.photos, index })}
//                         style={{ animationDelay: `${index * 0.1}s`, animation: 'fadeInUp 0.6s ease-out both' }}
//                       >
//                         <img
//                           src={photo}
//                           alt={`${selectedEvent.title} - Photo ${index + 1}`}
//                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                         />
//                         <div className="absolute inset-0 pointer-events-none flex items-center justify-center transition-all duration-300 ">
//                           <div className="transform scale-0 group-hover:scale-100 transition-transform duration-300">
//                             <Camera className="text-white" size={32} />
//                           </div>
//                         </div>
//                         <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                           {index + 1}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="space-y-8">
//             <AcaraFilter 
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//               viewMode={viewMode}
//               setViewMode={setViewMode}
//               totalEvents={events.length}
//               filteredCount={filteredEvents.length}
//             />
//             <div className={viewMode === 'grid' ? 'grid lg:grid-cols-2 gap-8' : 'space-y-6'}>
//               {filteredEvents.map((event, index) => (
//                <AcaraCard 
//   key={event.id}
//   event={event}
//   viewMode={viewMode}
//   onEventClick={() => navigate(`/artikel/${event.id}`)}
//   index={index}
// />
//               ))}
//             </div>

//             {filteredEvents.length === 0 && (
//               <div className="text-center py-12">
//                 <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
//                   <Search size={32} style={{ color: '#23246e' }} />
//                 </div>
//                 <h3 className="text-xl font-semibold mb-2" style={{ color: '#23246e' }}>Tidak ada acara ditemukan</h3>
//                 <p className="text-gray-600">Coba ubah kata kunci pencarian yang digunakan</p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {selectedPhoto && (
//         <PhotoModal
//           photo={selectedPhoto.photo}
//           photos={selectedPhoto.photos}
//           currentIndex={selectedPhoto.index}
//           onClose={() => setSelectedPhoto(null)}
//         />
//       )}

//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .line-clamp-3 {
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AcaraPage;

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React from 'react';
import AcaraBanner from '../components/AcaraBanner';
import AcaraFilter from '../components/AcaraFilter';
import AcaraCard from '../components/AcaraCard';
import kegiatanData from '../data/kegiatan.json';

// Extract events from kegiatan.json
const events = Array.isArray(kegiatanData.events) ? kegiatanData.events : [];

const AcaraPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const navigate = useNavigate();

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleEventClick = (event) => {
    // Create slug from event title or use event id
    const slug = event.slug || event.title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();
    
    navigate(`/acara/${slug}`, { state: { eventId: event.id } });
  };

  return (
    <div className="min-h-screen bg-white">
      <AcaraBanner events={events} />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="space-y-8">
          <AcaraFilter 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            viewMode={viewMode}
            setViewMode={setViewMode}
            totalEvents={events.length}
            filteredCount={filteredEvents.length}
          />
          
          <div className={viewMode === 'grid' ? 'grid lg:grid-cols-2 gap-8' : 'space-y-6'}>
            {filteredEvents.map((event, index) => (
              <AcaraCard 
                key={event.id}
                event={event}
                viewMode={viewMode}
                onEventClick={() => handleEventClick(event)}
                index={index}
              />
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(165, 234, 238, 0.2)' }}>
                <Search size={32} style={{ color: '#23246e' }} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#23246e' }}>Tidak ada acara ditemukan</h3>
              <p className="text-gray-600">Coba ubah kata kunci pencarian yang digunakan</p>
            </div>
          )}
        </div>
      </div>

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

export default AcaraPage;