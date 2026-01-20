
import React from 'react';
import { College } from '../types';

interface CollegeCardProps {
  college: College;
  onClick: (college: College) => void;
}

const CollegeCard: React.FC<CollegeCardProps> = ({ college, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer border border-slate-100 group"
      onClick={() => onClick(college)}
    >
      <div className="relative h-48">
        <img 
          src={college.image} 
          alt={college.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          NIRF #{college.nirfRanking}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-800 line-clamp-1">{college.name}</h3>
        <p className="text-slate-500 text-sm flex items-center mt-1">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {college.location}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-blue-600 font-semibold text-sm">View Details →</span>
          <div className="flex items-center">
            <span className="text-amber-500 font-bold">{college.overallRating}</span>
            <svg className="w-4 h-4 text-amber-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeCard;
