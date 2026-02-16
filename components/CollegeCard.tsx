
import React, { useState } from 'react';
import { College } from '../types';

interface CollegeCardProps {
  college: College;
  onClick: (college: College) => void;
}

const CollegeCard: React.FC<CollegeCardProps> = ({ college, onClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all cursor-pointer border border-slate-100 group h-full flex flex-col transform hover:-translate-y-1 duration-300"
      onClick={() => onClick(college)}
    >
      <div className="relative h-48 bg-slate-50 shrink-0 overflow-hidden">
        {!imgError ? (
          <img 
            src={college.image} 
            alt={college.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center relative">
            {/* Artistic Placeholder Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50 opacity-50" />
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#cbd5e1 0.5px, transparent 0.5px)', backgroundSize: '12px 12px' }} />
            
            <div className="relative z-10 flex flex-col items-center">
               <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-3 rotate-3 group-hover:rotate-0 transition-transform duration-300 border border-slate-100">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
               </div>
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-slate-100">Campus View</span>
            </div>
          </div>
        )}
        
        {/* Floating Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black shadow-lg uppercase tracking-wider">
            NIRF #{college.nirfRanking}
          </div>
          {college.typicalCutoffRank && (
            <div className="bg-slate-900/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-black shadow-lg uppercase tracking-wider border border-white/20">
              Cutoff ~{college.typicalCutoffRank.toLocaleString()}
            </div>
          )}
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">{college.name}</h3>
        <p className="text-slate-500 text-sm flex items-center mt-1">
          <svg className="w-4 h-4 mr-1 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {college.location}
        </p>

        <div className="mt-4 mb-4 flex flex-wrap gap-1.5">
          {college.examsAccepted.slice(0, 2).map(exam => (
            <span key={exam} className="text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-tighter border border-slate-200">
              {exam}
            </span>
          ))}
          {college.examsAccepted.length > 2 && (
            <span className="text-[9px] font-bold text-slate-400">+{college.examsAccepted.length - 2} more</span>
          )}
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-blue-600 font-bold text-sm flex items-center gap-1">
              Details
              <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            {college.website && (
              <a 
                href={college.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] text-slate-400 hover:text-indigo-600 font-bold uppercase tracking-wider mt-1.5 transition-colors flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                Website 
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
          <div className="flex items-center bg-amber-50 px-2 py-1 rounded-lg border border-amber-100 shadow-sm">
            <span className="text-amber-600 font-black text-[11px] leading-none">{college.overallRating}</span>
            <svg className="w-3 h-3 text-amber-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeCard;
