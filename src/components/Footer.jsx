const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div>
            <h3 className="font-semibold mb-3 text-sm md:text-base">Beranda</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">Layanan</a></li>
              <li><a href="#" className="hover:text-white transition">Informasi</a></li>
              <li><a href="#" className="hover:text-white transition">Kontak</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-sm md:text-base">Tentang Kami</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">Profil</a></li>
              <li><a href="#" className="hover:text-white transition">Visi Misi</a></li>
              <li><a href="#" className="hover:text-white transition">Struktur</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-sm md:text-base">Layanan</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">Pendaftaran</a></li>
              <li><a href="#" className="hover:text-white transition">Jadwal</a></li>
              <li><a href="#" className="hover:text-white transition">Antrian</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-sm md:text-base">Kontak</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Jl. Sentosa No. 123</li>
              <li>(021) 5567-8900</li>
              <li>info@puskesmassentosa.id</li>
            </ul>
          </div>
        </div>
        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-700 text-center text-gray-400 text-xs md:text-sm">
          <p>&copy; 2024 Puskesmas Sentosa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer