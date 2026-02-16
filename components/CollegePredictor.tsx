
import React, { useState } from 'react';
import { College } from '../types';
import { INITIAL_COLLEGES } from '../constants';

interface CollegePredictorProps {
  onCollegeSelect: (college: College) => void;
}

const CollegePredictor: React.FC<CollegePredictorProps> = ({ onCollegeSelect }) => {
  const [exam, setExam] = useState('JEE Main');
  const [rank, setRank] = useState<number | ''>('');
  const [results, setResults] = useState<College[]>([]);
  const [searched, setSearched] = useState(false);

  const exams = ['JEE Main', 'JEE Advanced', 'NEET', 'CUET', 'BITSAT', 'MHT-CET', 'TNEA', 'VITEEE'];

  const handlePredict = () => {
    if (rank === '') return;
    
    // Logic to filter colleges based on accepted exam and approximate rank
    const filtered = INITIAL_COLLEGES.filter(college => {
      const acceptsExam = college.examsAccepted.includes(exam);
      const isWithinRank = college.typicalCutoffRank ? rank <= (college.typicalCutoffRank * 1.5) : true;
      return acceptsExam && isWithinRank;
    }).sort((a, b) => (a.typicalCutoffRank || 0) - (b.typicalCutoffRank || 0));

    setResults(filtered);
    setSearched(true);
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-100">
      <div className="max-w-2xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">College Predictor 2025</h2>
        <p className="text-slate-500 font-medium">Enter your entrance details to see which Top 50 universities match your rank.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Select Entrance Exam</label>
          <select 
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-800 focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
            value={exam}
            onChange={(e) => setExam(e.target.value)}
          >
            {exams.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Enter Your Rank / Score</label>
          <div className="flex gap-4">
            <input 
              type="number" 
              placeholder="e.g. 5000"
              className="flex-1 bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-800 focus:border-blue-500 focus:bg-white outline-none transition-all"
              value={rank}
              onChange={(e) => setRank(e.target.value === '' ? '' : parseInt(e.target.value))}
            />
            <button 
              onClick={handlePredict}
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95"
            >
              PREDICT
            </button>
          </div>
        </div>
      </div>

      {searched && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-900">Recommended for You</h3>
            <span className="text-xs font-bold bg-blue-100 text-blue-600 px-3 py-1 rounded-full uppercase tracking-tighter">{results.length} Matches Found</span>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map(college => (
                <div 
                  key={college.id}
                  onClick={() => onCollegeSelect(college)}
                  className="group bg-slate-50 p-4 rounded-2xl border border-transparent hover:border-blue-500 hover:bg-white hover:shadow-xl transition-all cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm">
                      <img src={college.image} className="w-full h-full object-cover" alt={college.name} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600">{college.name}</h4>
                      <p className="text-xs text-slate-500">{college.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-tighter">NIRF RANK</span>
                    <span className="text-lg font-black text-slate-900">#{college.nirfRanking}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500 font-bold">No exact matches found for this rank in Top 50.</p>
              <p className="text-xs text-slate-400 mt-2">Try entering a different exam or rank to see broader results.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CollegePredictor;
