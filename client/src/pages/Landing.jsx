import React from 'react';
import { Link } from 'react-router-dom';
import { Database, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="p-4 border-b bg-white flex justify-between items-center px-8">
        <div className="flex items-center gap-2">
          <Database className="text-blue-600" />
          <span className="font-bold text-xl text-slate-800 tracking-tight">ERD Cloud MVP</span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 text-slate-600 hover:text-blue-600 font-medium transition-colors">LOGIN</Link>
          <Link to="/editor" className="px-4 py-2 bg-blue-600 text-white rounded-md font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95">START FOR FREE</Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto py-20">
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
          Design your database <span className="text-blue-600">Faster</span> & <span className="text-blue-600">Together</span>.
        </h1>
        <p className="text-xl text-slate-500 mb-10 max-w-2xl">
          A modern ERD design tool specifically optimized for **MS SQL Server**, MySQL, and PostgreSQL. 
          Build diagrams, generate DDL, and collaborate with your team.
        </p>
        <div className="flex gap-6">
          <Link to="/editor" className="group px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-xl flex items-center gap-2">
            Try Editor Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-2">Visual Editor</h3>
            <p className="text-slate-500 text-sm italic">Intuitive drag-and-drop canvas powered by React Flow.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-2">SQL Server Optimized</h3>
            <p className="text-slate-500 text-sm italic">Supports UNIQUEIDENTIFIER and DATETIME2 for modern MS SQL apps.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-2">Instant DDL</h3>
            <p className="text-slate-500 text-sm italic">Export clean CREATE TABLE scripts for your favorite database in one click.</p>
          </div>
        </div>
      </main>

      <footer className="p-8 border-t bg-white text-center text-slate-400 text-sm">
        © 2026 ERD Cloud MVP. Built with React & Node.js.
      </footer>
    </div>
  );
};

export default Landing;
