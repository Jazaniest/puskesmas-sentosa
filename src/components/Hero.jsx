const Hero = () => {
  return (
    <div className="bg-linear-to-r from-cyan-500 to-cyan-400 py-8 md:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-6 md:mb-0 md:w-1/2 text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">INFORMASI PENTING:</h1>
            <h2 className="text-xl md:text-3xl font-semibold mb-4">Pendaftaran vaksinasi COVID-19 dibuka!</h2>
            <button className="bg-white text-cyan-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
              Daftar Sekarang
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center md:justify-end mt-4 md:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=500&h=300&fit=crop" 
              alt="Medical professionals" 
              className="rounded-lg shadow-lg w-full max-w-md h-auto opacity-90"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;