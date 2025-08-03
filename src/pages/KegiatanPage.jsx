// src/pages/KegiatanPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import data from '../data/index.json';

const KegiatanPage = () => {
  const { events, eventPhotos } = data;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Dokumentasi Kegiatan</h1>
      <p className="text-lg text-gray-600 mb-10">
        Jelajahi momen-momen berharga dari berbagai kegiatan dan acara Alumni IPB Karawang
      </p>

      {/* Statistik */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div>
          <p className="text-3xl font-bold">{events.length}+</p>
          <p>Total Acara</p>
        </div>
        <div>
          <p className="text-3xl font-bold">31+</p>
          <p>Foto Tersimpan</p>
        </div>
        <div>
          <p className="text-3xl font-bold">5+</p>
          <p>Tahun Aktif</p>
        </div>
      </div>

      {/* List Kegiatan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <div
            key={event.id}
            className="border rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <img
              src={eventPhotos[event.photosKey]?.[0]}
              alt={event.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{event.title}</h2>
              <p className="text-sm text-gray-500 mb-2">{event.date}</p>
              <p className="text-sm text-gray-700 mb-3">{event.description}</p>
              <ul className="text-sm text-gray-600 list-disc list-inside mb-4">
                {event.activities.map((activity, i) => (
                  <li key={i}>{activity}</li>
                ))}
              </ul>
              <Link
                to={`/kegiatan/${event.id}`}
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Lihat Selengkapnya
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KegiatanPage;
