import { Calendar, Users } from 'lucide-react';

const InfoSection = () => {
  return (
    <div className="bg-gray-50 py-8 md:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* Notifikasi Terbaru */}
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4">NOTIFIKASI TERBARU</h2>
            <ul className="space-y-2 md:space-y-3">
              <li className="flex items-start p-2 rounded-lg hover:bg-gray-50 transition">
                <span className="text-cyan-500 mr-2 mt-1">•</span>
                <div>
                  <span className="text-gray-700 block">Perubahan jam operasional (10/05/2024)</span>
                  <span className="text-gray-500 text-sm">Buka Senin-Jumat 07:00-15:00</span>
                </div>
              </li>
              <li className="flex items-start p-2 rounded-lg hover:bg-gray-50 transition">
                <span className="text-cyan-500 mr-2 mt-1">•</span>
                <div>
                  <span className="text-gray-700 block">Sosialisasi PHBS</span>
                  <span className="text-gray-500 text-sm">Setiap Sabtu minggu ke-2</span>
                </div>
              </li>
              <li className="flex items-start p-2 rounded-lg hover:bg-gray-50 transition">
                <span className="text-cyan-500 mr-2 mt-1">•</span>
                <div>
                  <span className="text-gray-700 block">Vaksinasi COVID-19 Gratis</span>
                  <span className="text-gray-500 text-sm">Untuk usia 12 tahun ke atas</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Informasi */}
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4">INFORMASI</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-100 rounded flex items-center justify-center shrink-0">
                  <div className="w-0 h-0 border-l-8 border-l-cyan-600 border-t-6 border-t-transparent border-b-6 border-b-transparent"></div>
                </div>
                <div>
                  <span className="text-gray-700 font-medium block">Program Skrining Kesehatan Gratis</span>
                  <span className="text-gray-500 text-sm">Setiap hari Jumat</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-teal-100 rounded flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 md:w-6 md:h-6 text-teal-600" />
                </div>
                <div>
                  <span className="text-gray-700 font-medium block">Jadwal Posyandu Bulan Ini</span>
                  <span className="text-gray-500 text-sm">15-20 Mei 2024</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                </div>
                <div>
                  <span className="text-gray-700 font-medium block">Konsultasi Gizi</span>
                  <span className="text-gray-500 text-sm">Gratis untuk ibu hamil dan balita</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
