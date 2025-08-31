import Image from 'next/image';
import { useState } from 'react';

export default function SchoolCard({ school }) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-blue-300 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      {/* Board Type Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
          CBSE
        </span>
      </div>
      
      {/* City Badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className="bg-gray-800 text-white text-xs font-medium px-2 py-1 rounded">
          {school.city}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative h-52 bg-gradient-to-br from-blue-50 to-indigo-100">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        
        {!imageError && school.image ? (
          <Image
            src={school.image}
            alt={school.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={handleImageError}
            onLoad={handleImageLoad}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="text-center">
              <svg
                className="mx-auto h-16 w-16 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              <p className="mt-2 text-sm text-blue-600 font-medium">School Image</p>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* School Name */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
          {school.name}
        </h3>

        {/* Location */}
        <div className="flex items-center mb-4">
          <svg
            className="w-4 h-4 text-gray-500 mr-2 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-sm text-gray-600 font-medium">
            {school.address}
          </p>
        </div>

        {/* Apply Now Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 group-hover:bg-blue-700">
          Apply Now
        </button>
      </div>
    </div>
  );
}
