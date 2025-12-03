import React from 'react';

interface InfoIconProps {
  description: string;
}

export const InfoIcon: React.FC<InfoIconProps> = ({ description }) => (
  <div className="group relative inline-block ml-2">
    <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs cursor-help">
      ?
    </div>
    <div className="absolute left-0 top-6 w-64 bg-gray-800 text-white text-sm p-2 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
      {description}
    </div>
  </div>
);
