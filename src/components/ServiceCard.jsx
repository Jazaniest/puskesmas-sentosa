import { useState } from 'react';

//eslint-disable-next-line
const ServiceCard = ({ icon: Icon, title, color, onClick }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleTouchStart = () => setIsPressed(true);
  const handleTouchEnd = () => setIsPressed(false);

  return (
    <div 
      className={`
        ${color} rounded-lg p-4 md:p-6 flex flex-col items-center justify-center text-white 
        hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 
        cursor-pointer min-h-[120px] md:min-h-40 active:scale-95
        ${isPressed ? 'scale-95 shadow-inner' : ''}
        border-2 border-transparent hover:border-white
      `}
      onClick={onClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
    >
      <Icon className="w-8 h-8 md:w-12 md:h-12 mb-2 md:mb-3" />
      <h3 className="text-sm md:text-lg font-semibold text-center">{title}</h3>
    </div>
  );
};

export default ServiceCard