
import React, { useState } from 'react';

interface SignupGateProps {
  onSuccess: (name: string, email: string) => void;
}

const SignupGate: React.FC<SignupGateProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid name and email address to continue.');
      return;
    }
    onSuccess(formData.name, formData.email);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-xl">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-lg w-full p-10 text-center animate-in fade-in zoom-in duration-500 border border-slate-100">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-3">Join UniPath India</h2>
        <p className="text-slate-500 mb-10 text-lg">Sign up to unlock the Top 100 NIRF rankings, verified fee structures, and campus galleries.</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Full Name</label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-900 font-medium"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="text-left">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Email Address</label>
            <input
              type="email"
              placeholder="rahul@example.com"
              className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-900 font-medium"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          {error && <p className="text-red-500 text-sm font-medium animate-pulse">{error}</p>}
          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-5 rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] mt-4"
          >
            Create Free Account
          </button>
        </form>
        <p className="mt-8 text-xs text-slate-400 font-medium">Already have an account? <span className="text-blue-600 cursor-pointer">Log in</span></p>
      </div>
    </div>
  );
};

export default SignupGate;
