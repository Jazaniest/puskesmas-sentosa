import { useState } from 'react';
import { Clipboard, Users, Clock, Calendar } from 'lucide-react';
import ServiceCard from './ServiceCard';
import ServiceDetail from './ServiceDetail';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    { icon: Clipboard, title: 'Daftar Kunjungan', color: 'bg-cyan-500' },
    { icon: Users, title: 'Lihat Antrian', color: 'bg-cyan-600' },
    { icon: Clock, title: 'Riwayat Kunjungan', color: 'bg-teal-500' },
    { icon: Calendar, title: 'Jadwal Dokter', color: 'bg-teal-600' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Layanan Puskesmas</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Akses berbagai layanan kesehatan kami dengan mudah dan cepat</p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {services.map((service, index) => (
          <ServiceCard 
            key={index} 
            {...service} 
            onClick={() => setSelectedService(service.title)}
          />
        ))}
      </div>

      {selectedService && (
        <ServiceDetail 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )}
    </div>
  );
};

export default Services;