
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { College } from './types';
import { INITIAL_COLLEGES } from './constants';
import CollegeCard from './components/CollegeCard';
import CollegeDetails from './components/CollegeDetails';
import AICounselor from './components/AICounselor';
import SignupGate from './components/SignupGate';
import CollegePredictor from './components/CollegePredictor';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'predict' | 'ai'>('explore');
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
    return INITIAL_COLLEGES.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory ? c.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.nirfRanking - b.nirfRanking);
  }, [searchTerm, selectedCategory]);

  const categories = ['IIT', 'NIT', 'Medical', 'Management', 'Private'];

  return (
    <div className="min-h-screen pb-20 bg-[#F8FAFC]">
      {!user && <SignupGate onSuccess={handleSignupSuccess} />}

      {/* Header */}
      <header className="bg-white/95 border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 bg-slate-900 rounded-[14px] flex items-center justify-center shadow-xl rotate-3 hover:rotate-0 transition-transform cursor-pointer">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className="hidden lg:block">
              <h1 className="text-xl font-black text-slate-900 leading-none">UniPath</h1>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">India Central</span>
            </div>
          </div>

          {/* Search Input */}
          <div className="flex-1 max-w-lg relative group/search" ref={searchRef}>
            <div className="relative overflow-hidden rounded-2xl transition-all duration-300 ease-out focus-within:shadow-2xl focus-within:shadow-blue-500/10 focus-within:ring-4 focus-within:ring-blue-500/5">
              <input 
                type="text" 
                placeholder="Search colleges or cities..."
                className="w-full bg-slate-100 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:bg-white transition-all duration-300 text-sm font-semibold outline-none text-slate-900 placeholder:text-slate-400"
                value={searchTerm}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 group-focus-within/search:scale-110">
                <svg className="w-5 h-5 text-slate-400 group-focus-within/search:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-[24px] shadow-2xl border border-slate-100 overflow-hidden z-[60] animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="px-5 py-3 bg-slate-50/80 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Top Matches</div>
                <div className="max-h-[350px] overflow-y-auto scrollbar-hide">
                  {suggestions.map((c) => (
                    <button 
                      key={c.id}
                      onClick={() => {
                        setSelectedCollege(c);
                        setShowSuggestions(false);
                        setSearchTerm(c.name);
                      }}
                      className="w-full px-6 py-4 text-left hover:bg-blue-50 transition-colors flex items-center justify-between border-b border-slate-50 last:border-none group/item"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover/item:shadow-md transition-shadow">
                          <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <span className="block text-sm font-bold text-slate-800 group-hover/item:text-blue-600 transition-colors">{c.name}</span>
                          <span className="block text-xs text-slate-500">{c.location}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-black bg-slate-100 text-slate-600 group-hover/item:bg-slate-900 group-hover/item:text-white px-2.5 py-1 rounded-full transition-colors">NIRF #{c.nirfRanking}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 pl-2 pr-4 py-1.5 rounded-2xl hover:bg-white transition-colors cursor-pointer group">
                <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold text-xs uppercase group-hover:scale-105 transition-transform">
                  {user.name.charAt(0)}
                </div>
                <span className="text-xs font-black text-slate-900 hidden sm:block">Hi, {user.name.split(' ')[0]}</span>
              </div>
            ) : (
              <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-xs font-black shadow-xl hover:bg-black transition-all active:scale-95">Sign In</button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white pt-24 pb-40 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 bg-white/10 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.25em] mb-10 border border-white/20 backdrop-blur-xl">
            Admission Season 2025
          </div>
          <h2 className="text-6xl md:text-8xl font-black mb-10 leading-[0.95] tracking-tighter">
            Every Top 50 <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-500">University at your feet.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl mb-14 leading-relaxed font-medium">
            Discover the NIRF Top 50 institutions. Use our predictor to match your rank with the best colleges in India.
          </p>
          
          <div className="flex items-center justify-center gap-4 bg-white/5 p-2 rounded-3xl max-w-md mx-auto border border-white/10 backdrop-blur-2xl">
            <button onClick={() => setActiveTab('explore')} className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all ${activeTab === 'explore' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-300 hover:text-white'}`}>EXPLORE</button>
            <button onClick={() => setActiveTab('predict')} className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all ${activeTab === 'predict' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-300 hover:text-white'}`}>PREDICT</button>
            <button onClick={() => setActiveTab('ai')} className={`flex-1 py-4 rounded-2xl text-xs font-black transition-all ${activeTab === 'ai' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-300 hover:text-white'}`}>ASK AI</button>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 -mt-20 relative z-20">
        {activeTab === 'explore' && (
          <div className="space-y-16">
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex gap-6 items-center">
                 <div className="bg-slate-900 text-white w-20 h-20 rounded-[2rem] flex items-center justify-center text-3xl font-black rotate-3 hover:rotate-0 transition-transform">50</div>
                 <div>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tight">Top Institutions</h3>
                   <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">NIRF National Rankings List</p>
                 </div>
               </div>
               <div className="flex flex-wrap gap-2 justify-center">
                 <button 
                   onClick={() => setSelectedCategory(null)}
                   className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${!selectedCategory ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                 >
                   All
                 </button>
                 {categories.map(cat => (
                   <button 
                     key={cat} 
                     onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                     className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectedCategory === cat ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900'}`}
                   >
                     {cat}
                   </button>
                 ))}
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredColleges.map(college => (
                <CollegeCard key={college.id} college={college} onClick={setSelectedCollege} />
              ))}
            </div>
            {filteredColleges.length === 0 && (
              <div className="text-center py-40">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900">No results found</h3>
                <p className="text-slate-500 mt-2 font-medium">Try searching for a different college or changing filters.</p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory(null);
                  }}
                  className="mt-8 text-blue-600 font-bold hover:underline"
                >
                  Clear all search results and filters
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'predict' && (
          <div className="max-w-4xl mx-auto">
            <CollegePredictor onCollegeSelect={setSelectedCollege} />
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="max-w-4xl mx-auto">
            <AICounselor />
          </div>
        )}
      </main>

      {selectedCollege && (
        <CollegeDetails college={selectedCollege} onClose={() => setSelectedCollege(null)} />
      )}
    </div>
  );
};

export default App;
