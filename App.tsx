
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { College } from './types';
import { INITIAL_COLLEGES } from './constants';
import CollegeCard from './components/CollegeCard';
import CollegeDetails from './components/CollegeDetails';
import AICounselor from './components/AICounselor';
import SignupGate from './components/SignupGate';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'ai'>('explore');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('unipath_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignupSuccess = (name: string, email: string) => {
    const userData = { name, email };
    setUser(userData);
    localStorage.setItem('unipath_user', JSON.stringify(userData));
  };

  const suggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return INITIAL_COLLEGES.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm]);

  const filteredColleges = useMemo(() => {
    return INITIAL_COLLEGES.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => a.nirfRanking - b.nirfRanking);
  }, [searchTerm]);

  return (
    <div className="min-h-screen pb-20 bg-[#F8FAFC]">
      {!user && <SignupGate onSuccess={handleSignupSuccess} />}

      {/* Modern Header */}
      <header className="bg-white/90 border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 bg-slate-900 rounded-[14px] flex items-center justify-center shadow-xl -rotate-2">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-slate-900 leading-none tracking-tight">UniPath</h1>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">India Central</span>
            </div>
          </div>

          {/* Centered Search with Dropdown Suggestions */}
          <div className="flex-1 max-w-2xl relative" ref={searchRef}>
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Search colleges, cities or rankings..."
                className="w-full bg-slate-100 border-2 border-transparent rounded-2xl py-3 pl-12 pr-4 focus:border-blue-500 focus:bg-white transition-all text-sm font-semibold outline-none shadow-sm group-hover:bg-slate-200/50"
                value={searchTerm}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
              />
              <svg className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* Real-time Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-[24px] shadow-2xl border border-slate-100 overflow-hidden z-[60] animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="px-5 py-3 bg-slate-50/80 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] border-b">Top Matches</div>
                <div className="max-h-[400px] overflow-y-auto">
                  {suggestions.map((c) => (
                    <button 
                      key={c.id}
                      onClick={() => {
                        setSelectedCollege(c);
                        setShowSuggestions(false);
                        setSearchTerm(c.name);
                      }}
                      className="w-full px-6 py-4 text-left hover:bg-blue-50/50 transition-colors flex items-center justify-between border-b border-slate-50 last:border-none group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm shrink-0">
                          <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <span className="block text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{c.name}</span>
                          <span className="block text-xs text-slate-500 font-medium">{c.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] font-black bg-slate-900 text-white px-2.5 py-1 rounded-full uppercase tracking-tighter">NIRF #{c.nirfRanking}</span>
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{c.overallRating} ★</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {user ? (
              <div className="flex items-center gap-3 bg-white border border-slate-200 pl-2 pr-4 py-1.5 rounded-2xl shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-slate-200">
                  {user.name.charAt(0)}
                </div>
                <div className="hidden md:block">
                  <p className="text-xs font-black text-slate-900 leading-none mb-1">Hi, {user.name.split(' ')[0]}</p>
                  <p className="text-[9px] text-green-600 font-bold uppercase tracking-widest">Student Verified</p>
                </div>
              </div>
            ) : (
              <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-xs font-black shadow-xl hover:bg-black transition-all">Sign In</button>
            )}
          </div>
        </div>
      </header>

      {/* Interactive Hero */}
      <section className="bg-slate-900 text-white pt-28 pb-40 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 bg-white/10 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.25em] mb-10 border border-white/20 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
            Live Updates: Admission 2025-26
          </div>
          <h2 className="text-6xl md:text-8xl font-black mb-10 leading-[0.95] tracking-tighter">
            Build Your Future <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-600">Smart & Verified.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl mb-14 leading-relaxed font-medium">
            Explore 100+ Top Indian Universities with real data on fees, hostels, and infra. No fake ads. Just pure rankings.
          </p>
          
          <div className="flex items-center justify-center gap-4 bg-white/5 p-2 rounded-3xl max-w-sm mx-auto border border-white/10 backdrop-blur-3xl ring-1 ring-white/10">
            <button 
              onClick={() => setActiveTab('explore')}
              className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all tracking-[0.1em] ${activeTab === 'explore' ? 'bg-white text-slate-900 shadow-2xl' : 'text-slate-300 hover:bg-white/10'}`}
            >
              BROWSE NIRF
            </button>
            <button 
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all tracking-[0.1em] ${activeTab === 'ai' ? 'bg-white text-slate-900 shadow-2xl' : 'text-slate-300 hover:bg-white/10'}`}
            >
              AI CONSULTANT
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 -mt-20 relative z-20">
        {activeTab === 'explore' ? (
          <div className="space-y-16">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
               <div className="flex gap-6 items-center">
                 <div className="bg-slate-900 text-white w-20 h-20 rounded-[30px] flex items-center justify-center text-3xl font-black shadow-2xl shadow-slate-900/20 rotate-3">100</div>
                 <div>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tight">Top Universities</h3>
                   <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-1">Official NIRF 2024 List</p>
                 </div>
               </div>
               <div className="flex flex-wrap gap-3 justify-center">
                 {['IIT', 'NIT', 'Medical', 'Research', 'Private'].map(cat => (
                   <button key={cat} className="px-7 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] font-black text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all uppercase tracking-[0.15em]">
                     {cat}
                   </button>
                 ))}
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredColleges.map(college => (
                <CollegeCard 
                  key={college.id} 
                  college={college} 
                  onClick={setSelectedCollege} 
                />
              ))}
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-black rounded-[50px] p-12 md:p-24 text-white flex flex-col lg:flex-row items-center justify-between gap-16 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 opacity-10 blur-3xl w-96 h-96 bg-blue-500 rounded-full" />
               <div className="relative z-10 text-center lg:text-left max-w-xl">
                <div className="inline-block bg-blue-500/20 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-8 border border-blue-500/30">Global Search Access</div>
                <h3 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tighter">AI Counselor for <br/><span className="text-blue-400">Any University</span></h3>
                <p className="text-slate-400 text-xl font-medium leading-relaxed">Simply ask about any college in India. Our AI will scan live web data to give you the most recent fee hikes, infra photos, and admission dates.</p>
              </div>
              <button 
                onClick={() => setActiveTab('ai')}
                className="bg-white text-slate-900 px-14 py-7 rounded-[30px] font-black shadow-2xl hover:scale-105 transition-transform relative z-10 text-xl tracking-tight"
              >
                CONSULT AI NOW
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto pb-24">
            <AICounselor />
          </div>
        )}
      </main>

      {selectedCollege && (
        <CollegeDetails 
          college={selectedCollege} 
          onClose={() => setSelectedCollege(null)} 
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-32 pb-20 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
                 <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                </svg>
              </div>
              <span className="font-black text-3xl text-slate-900 tracking-tighter">UniPath India</span>
            </div>
            <p className="text-slate-500 max-w-md font-medium text-lg leading-relaxed italic">"Transforming how students choose their education by providing verified, transparent, and real-time university data."</p>
          </div>
          <div className="space-y-6">
            <h4 className="font-black text-slate-900 uppercase tracking-[0.2em] text-[11px]">Resources</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li className="hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> NIRF 2024 List
              </li>
              <li className="hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> Entrance Calendars
              </li>
              <li className="hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> AI Fee Guide
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-black text-slate-900 uppercase tracking-[0.2em] text-[11px]">Contact</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> support@unipath.in
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> New Delhi, India
              </li>
              <li className="hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" /> Admin Portal
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">© 2025 UniPath India — Developed for Students</p>
          <div className="flex gap-3">
             <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer">𝕏</div>
             <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer">in</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
