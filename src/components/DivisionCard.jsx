import { Crown, User, Shield } from 'lucide-react';
import React from 'react';

const DivisionCard = ({ division }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">{division.name}</h3>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-10 h-10 rounded-full flex items-center justify-center">
            <Crown className="text-blue-600" size={16} />
          </div>
          <div>
            <p className="font-medium text-gray-800">{division.ketua}</p>
            <p className="text-sm text-gray-600">Ketua</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-10 h-10 rounded-full flex items-center justify-center">
            <User className="text-green-600" size={16} />
          </div>
          <div>
            <p className="font-medium text-gray-800">{division.sekretaris}</p>
            <p className="text-sm text-gray-600">Sekretaris</p>
          </div>
        </div>
        <div className="ml-13 space-y-2">
          <p className="text-sm font-medium text-gray-700 mb-2">Anggota:</p>
          {division.anggota.map((anggota, idx) => (
            <div key={idx} className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-gray-100 to-slate-100 w-8 h-8 rounded-full flex items-center justify-center">
                <Shield className="text-gray-600" size={12} />
              </div>
              <p className="text-gray-700">{anggota}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DivisionCard;