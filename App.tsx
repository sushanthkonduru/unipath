
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { College } from './types';
import { fetchColleges } from './services/collegeService';
import CollegeCard from './components/CollegeCard';
import CollegeDetails from './components/CollegeDetails';
import AICounselor from './components/AICounselor';
import SignupGate from './components/SignupGate';
import CollegePredictor from './components/CollegePredictor';
import AdminDashboard from './components/AdminDashboard';

const App: React.FC = () => {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'predict' | 'ai' | 'admin'>('explore');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const collegeData = await fetchColleges();
      setColleges(collegeData);
      setLoading(false);
    };
    loadData();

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

  const filteredColleges = useMemo(() => {
    return colleges.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory ? c.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.nirfRanking - b.nirfRanking);
  }, [colleges, searchTerm, selectedCategory]);

  const suggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return colleges.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [colleges, searchTerm]);

  const categories = ['IIT', 'NIT', 'Medical', 'Management', 'Private'];

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {!user && <SignupGate onSuccess={handleSignupSuccess} />}

      {/* Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter">UniPath</h1>
          </div>

          <div className="flex-1 max-w-lg relative" ref={searchRef}>
            <input 
              type="text" 
              placeholder="Search universities..."
              className="w-full bg-slate-100 rounded-full py-2.5 pl-10 pr-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              value={searchTerm}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-[60]">
                {suggestions.map((c) => (
                  <button 
                    key={c.id}
                    onClick={() => {
                      setSelectedCollege(c);
                      setShowSuggestions(false);
                      setSearchTerm(c.name);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-slate-50 flex items-center gap-3 border-b border-slate-50 last:border-none"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                      <img src={c.image} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-slate-800">{c.name}</span>
                      <span className="block text-[10px] text-slate-400 font-medium">{c.location}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-1">
              <button onClick={() => setActiveTab('explore')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'explore' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-900'}`}>Explore</button>
              <button onClick={() => setActiveTab('predict')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'predict' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-900'}`}>Predictor</button>
              <button onClick={() => setActiveTab('ai')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'ai' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-900'}`}>AI Chat</button>
            </div>
            
            {user && (
              <div 
                onClick={() => setActiveTab('admin')}
                className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white font-black text-xs cursor-pointer hover:scale-105 transition-transform border-2 border-white shadow-md"
              >
                {user.name.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      {activeTab === 'explore' && !searchTerm && (
        <section className="bg-white border-b border-slate-200 py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
              Discover Your Future <br/>
              <span className="text-blue-600">Post-12th University.</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg mb-8 font-medium">
              We've connected the NIRF Top 50 institutions to help you find the best match for your rank and career goals.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all border ${selectedCategory === cat ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {activeTab === 'explore' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredColleges.map(college => (
              <CollegeCard key={college.id} college={college} onClick={setSelectedCollege} />
            ))}
          </div>
        )}

        {activeTab === 'predict' && <CollegePredictor onCollegeSelect={setSelectedCollege} />}
        {activeTab === 'ai' && <AICounselor />}
        {activeTab === 'admin' && <AdminDashboard />}
      </main>

      {selectedCollege && (
        <CollegeDetails college={selectedCollege} onClose={() => setSelectedCollege(null)} />
      )}
    </div>
  );
};

export default App;
