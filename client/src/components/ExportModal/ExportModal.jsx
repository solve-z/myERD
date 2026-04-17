import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import { useStore } from '../../store/useEditorStore';
import { generateDDL } from '../../utils/sqlGenerator';

const ExportModal = () => {
  const { nodes, edges, isExportModalOpen, setExportModalOpen } = useStore();
  const [dialect, setDialect] = useState('mssql');
  const [sql, setSql] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isExportModalOpen) {
      setSql(generateDDL(nodes, edges, dialect));
    }
  }, [isExportModalOpen, nodes, edges, dialect]);

  const handleCopy = () => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isExportModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <Download size={18} className="text-blue-600" />
            EXPORT SQL (DDL)
          </h2>
          <button 
            onClick={() => setExportModalOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dialect Selector */}
        <div className="px-4 py-3 flex gap-4 bg-white border-b border-slate-100">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              name="dialect" 
              value="mssql" 
              checked={dialect === 'mssql'} 
              onChange={(e) => setDialect(e.target.value)}
              className="accent-blue-600"
            />
            <span className={`text-sm ${dialect === 'mssql' ? 'font-bold text-blue-600' : 'text-slate-600'}`}>MS SQL Server</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              name="dialect" 
              value="mysql" 
              checked={dialect === 'mysql'} 
              onChange={(e) => setDialect(e.target.value)}
              className="accent-blue-600"
            />
            <span className={`text-sm ${dialect === 'mysql' ? 'font-bold text-blue-600' : 'text-slate-600'}`}>MySQL</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              name="dialect" 
              value="postgresql" 
              checked={dialect === 'postgresql'} 
              onChange={(e) => setDialect(e.target.value)}
              className="accent-blue-600"
            />
            <span className={`text-sm ${dialect === 'postgresql' ? 'font-bold text-blue-600' : 'text-slate-600'}`}>PostgreSQL</span>
          </label>
        </div>

        {/* Code Preview */}
        <div className="flex-1 overflow-auto p-4 bg-slate-900">
          <pre className="text-xs text-blue-100 font-mono leading-relaxed">
            {sql}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
          <button 
            onClick={() => setExportModalOpen(false)}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
          >
            CANCEL
          </button>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-bold transition-all shadow-md active:scale-95"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'COPIED!' : 'COPY TO CLIPBOARD'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
