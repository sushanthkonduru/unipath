
import React from 'react';
import { College } from '../types';

interface CollegeDetailsProps {
  college: College;
  onClose: () => void;
}

const CollegeDetails: React.FC<CollegeDetailsProps> = ({ college, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[90vh] flex flex-col">
        {/* Header Image */}
        <div className="relative h-72 flex-shrink-0">
          <img src={college.image} alt={college.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-6 left-8 text-white pr-8">
            <div className="flex items-center gap-3 mb-2">
               <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">NIRF #{college.nirfRanking}</span>
               <span className="flex items-center text-amber-400 font-bold text-sm bg-black/20 px-2 py-1 rounded-lg backdrop-blur-sm">
                 <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                 {college.overallRating}
               </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{college.name}</h2>
            <p className="opacity-90 flex items-center mt-2 text-lg">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {college.location}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">About University</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{college.description}</p>
              </section>

              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  Admission & Cutoffs
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Exams Accepted</h4>
                      <div className="flex flex-wrap gap-2">
                        {college.examsAccepted.map(exam => (
                          <span key={exam} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold border border-blue-100">
                            {exam}
                          </span>
                        ))}
                      </div>
                    </div>
                    {college.typicalCutoffRank && (
                      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-800">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">General Cutoff Rank</h4>
                        <p className="text-2xl font-black">~{college.typicalCutoffRank.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-400 mt-1">*Approximate closing rank based on 2024 data</p>
                      </div>
                    )}
                  </div>
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Process Summary</h4>
                    <p className="text-sm text-slate-600 italic leading-relaxed">{college.admissionProcess}</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Campus Infrastructure
                </h3>
                <p className="text-slate-600 mb-6">{college.infrastructure.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {college.infrastructure.images.map((img, i) => (
                    <div key={i} className="group relative overflow-hidden rounded-2xl h-48 shadow-md">
                      <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 ring-1 ring-slate-200/50">
                <h4 className="text-xl font-bold text-slate-800 mb-6">Hostel & Living</h4>
                <div className="space-y-6">
                   <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                     <p className="text-xs text-indigo-500 uppercase font-bold tracking-widest mb-1">Fee Structure</p>
                     <p className="text-indigo-900 font-bold text-xl">{college.hostelFees}</p>
                     <p className="text-xs text-indigo-400 mt-1">Includes laundry, mess and Wi-Fi</p>
                   </div>
                   
                   <div>
                     <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-3">Core Facilities</p>
                     <div className="flex flex-wrap gap-2">
                       {college.facilities.map((f, i) => (
                         <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-xl font-semibold flex items-center gap-1.5">
                           <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                           {f}
                         </span>
                       ))}
                     </div>
                   </div>
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-3xl shadow-xl text-white">
                <h4 className="text-xl font-bold mb-4">Official Channel</h4>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">Directly access the admission portal of {college.name} for official brochures and online applications.</p>
                <a 
                  href={college.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/20"
                >
                  Visit Website ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetails;
