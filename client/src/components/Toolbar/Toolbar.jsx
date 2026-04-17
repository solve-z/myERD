import React from 'react';
import { Plus, Download, Save, Database, ArrowLeft, GitCommit, GitBranch, GitPullRequest } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useEditorStore';

const Toolbar = ({ onSave, isSavedProject }) => {
  const { addNode, setExportModalOpen, selectedEdgeType, setSelectedEdgeType } = useStore();
  const navigate = useNavigate();

  const handleAddTable = () => {
    const id = `table-${Date.now()}`;
    const newNode = {
      id,
      type: 'tableNode',
      position: { x: 100, y: 100 },
      data: {
        tableName: `table_${Date.now().toString().slice(-4)}`,
        columns: [
          { id: `${id}-col-1`, name: 'id', type: 'UNIQUEIDENTIFIER', pk: true },
        ],
      },
    };
    addNode(newNode);
  };

  return (
    <div className="flex items-center gap-2 p-2 bg-white border-b border-slate-200 shadow-sm overflow-x-auto">
      <div className="flex items-center gap-1 border-r border-slate-200 pr-3 mr-1">
        <button 
          onClick={() => navigate(isSavedProject ? '/dashboard' : '/')}
          className="p-1.5 hover:bg-slate-100 rounded text-slate-500 mr-1"
        >
          <ArrowLeft size={16} />
        </button>
        <Database size={18} className="text-blue-600" />
        <span className="font-bold text-slate-700 text-sm whitespace-nowrap">ERD Cloud MVP</span>
      </div>

      <button
        onClick={handleAddTable}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold transition-all shadow-md active:scale-95 mr-2 shrink-0"
      >
        <Plus size={14} />
        ADD TABLE
      </button>

      {/* Relationship Selector */}
      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0">
        <button
          onClick={() => setSelectedEdgeType('1:1')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${selectedEdgeType === '1:1' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200'}`}
        >
          <GitCommit size={14} />
          1 : 1
        </button>
        <button
          onClick={() => setSelectedEdgeType('1:n')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${selectedEdgeType === '1:n' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200'}`}
        >
          <GitBranch size={14} />
          1 : N
        </button>
        <button
          onClick={() => setSelectedEdgeType('m:n')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${selectedEdgeType === 'm:n' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200'}`}
        >
          <GitPullRequest size={14} />
          M : N
        </button>
      </div>

      <div className="ml-auto flex items-center gap-2 shrink-0">
        {isSavedProject && (
          <button 
            onClick={onSave}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded text-xs font-medium transition-colors"
          >
            <Save size={14} />
            SAVE
          </button>
        )}
        <button 
          onClick={() => setExportModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded text-xs font-bold transition-all shadow-md active:scale-95"
        >
          <Download size={14} />
          EXPORT SQL
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
