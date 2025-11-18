import { ArrowLeft, X } from 'lucide-react';

const ServiceDetail = ({ service, onClose }) => {
  const serviceDetails = {
    'Daftar Kunjungan': {
      description: 'Lakukan pendaftaran kunjungan secara online untuk menghemat waktu',
      steps: ['Pilih jenis layanan', 'Isi data diri', 'Pilih jadwal', 'Dapatkan nomor antrian'],
      duration: '5-10 menit',
      requirements: ['KTP', 'Kartu BPJS (jika ada)']
    },
    'Lihat Antrian': {
      description: 'Pantau posisi antrian secara real-time',
      features: ['Nomor antrian saat ini', 'Perkiraan waktu tunggu', 'Loket pelayanan'],
      waitTime: '15-30 menit'
    },
    'Riwayat Kunjungan': {
      description: 'Akses riwayat kunjungan dan hasil pemeriksaan',
      records: ['Kunjungan terakhir', 'Diagnosa', 'Resep obat', 'Jadwal kontrol'],
      access: 'Data 6 bulan terakhir'
    },
    'Jadwal Dokter': {
      description: 'Informasi jadwal praktik dokter spesialis dan umum',
      schedule: ['Senin - Jumat: 08:00-14:00', 'Sabtu: 08:00-12:00'],
      notes: 'Dilayani berdasarkan antrian'
    }
  };

  const detail = serviceDetails[service];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 rounded-t-xl flex items-center justify-between">
          <button 
            onClick={onClose}
            className="flex items-center text-gray-600 hover:text-teal-600 transition"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Kembali
          </button>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{service}</h2>
          <p className="text-gray-600 mb-6">{detail.description}</p>
          
          <div className="space-y-4">
            {detail.steps && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Tahapan:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {detail.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {detail.features && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Fitur:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {detail.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {detail.duration && (
              <div className="bg-cyan-50 p-3 rounded-lg">
                <span className="text-cyan-700 font-medium">Estimasi: {detail.duration}</span>
              </div>
            )}
            
            {detail.requirements && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Dokumen yang diperlukan:</h3>
                <div className="flex flex-wrap gap-2">
                  {detail.requirements.map((req, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <button className="w-full bg-cyan-500 text-white py-3 rounded-lg font-semibold hover:bg-cyan-600 transition mt-6">
              Akses Layanan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail