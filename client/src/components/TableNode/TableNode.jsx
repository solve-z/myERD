import React, { memo, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../../store/useEditorStore';

const TableNode = ({ id, data, selected }) => {
  const { tableName, columns } = data;
  const { addColumn, updateColumn, deleteColumn, deleteNode, updateNodeData } = useStore();
  const [isEditingTableName, setIsEditingTableName] = useState(false);

  const handleAddColumn = (e) => {
    e.stopPropagation();
    addColumn(id);
  };

  const handleDeleteTable = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete table "${tableName}"?`)) {
      deleteNode(id);
    }
  };

  return (
    // 'group' 클래스를 추가하여 마우스 호버 상태를 감지함
    <div className={`group/table min-w-[220px] border-2 rounded-md bg-white shadow-lg transition-all ${selected ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-blue-200 z-50' : 'border-slate-300'}`}>
      {/* Table Name (Header) */}
      <div className="bg-slate-100 px-3 py-2 border-b border-slate-300 flex justify-between items-center group/header rounded-t-[4px]">
        {isEditingTableName ? (
          <input
            autoFocus
            className="text-sm font-bold text-slate-700 bg-white border border-blue-400 px-1 rounded outline-none w-full"
            value={tableName}
            onChange={(e) => updateNodeData(id, { tableName: e.target.value })}
            onBlur={() => setIsEditingTableName(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingTableName(false)}
          />
        ) : (
          <h3 
            className="text-sm font-bold text-slate-700 cursor-pointer hover:text-blue-600 truncate flex-1"
            onClick={() => setIsEditingTableName(true)}
          >
            {tableName || 'new_table'}
          </h3>
        )}
        <button 
          onClick={handleDeleteTable}
          className="ml-2 text-slate-400 hover:text-red-500 opacity-0 group-hover/header:opacity-100 transition-opacity"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Columns List */}
      <div className="flex flex-col text-[11px] text-slate-600">
        {columns && columns.map((col) => (
          <div 
            key={col.id} 
            className="group relative flex justify-between items-center px-3 py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors"
          >
            {/* Left handle - Target (하늘색) */}
            <Handle
              type="target"
              position={Position.Left}
              id={col.id}
              // opacity-0을 기본으로 하고, 테이블 호버 시 opacity-100이 되도록 설정
              className="!w-4 !h-4 !bg-blue-300 !border-2 !border-white hover:!bg-blue-600 hover:!scale-125 transition-all !z-[100] shadow-md !pointer-events-auto opacity-0 group-hover/table:opacity-100"
              style={{ left: '-10px' }}
            />

            <div className="flex flex-1 items-center gap-2 overflow-hidden mr-2">
              <input
                type="checkbox"
                checked={col.pk}
                onChange={(e) => updateColumn(id, col.id, { pk: e.target.checked })}
                className="w-3.5 h-3.5 cursor-pointer accent-orange-500 shrink-0"
                title="Primary Key"
              />
              <input
                className="font-medium bg-transparent border-none outline-none focus:bg-white focus:ring-1 focus:ring-blue-200 rounded px-1 w-full truncate text-slate-700"
                value={col.name}
                onChange={(e) => updateColumn(id, col.id, { name: e.target.value })}
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                className="bg-transparent border-none outline-none text-[10px] text-slate-400 italic cursor-pointer focus:text-slate-600 appearance-none hover:underline"
                value={col.type}
                onChange={(e) => updateColumn(id, col.id, { type: e.target.value })}
              >
                <option value="INT">INT</option>
                <option value="VARCHAR(255)">VARCHAR(255)</option>
                <option value="NVARCHAR(MAX)">NVARCHAR(MAX)</option>
                <option value="DATETIME2">DATETIME2</option>
                <option value="UNIQUEIDENTIFIER">UUID</option>
              </select>

              <button 
                onClick={() => deleteColumn(id, col.id)}
                className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            </div>

            {/* Right handle - Source (진파란색) */}
            <Handle
              type="source"
              position={Position.Right}
              id={col.id}
              // 테이블 전체 호버가 아닌, 해당 컬럼(행)에 호버했을 때만 표시되도록 group-hover 사용
              className="!w-4 !h-4 !bg-blue-500 !border-2 !border-white hover:!bg-blue-700 hover:!scale-125 transition-all !z-[100] shadow-md !pointer-events-auto opacity-0 group-hover:opacity-100"
              style={{ right: '-10px' }}
            />
          </div>
        ))}
      </div>

      {/* Add Column Button */}
      <button
        onClick={handleAddColumn}
        className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-blue-600 flex items-center justify-center gap-1 transition-colors border-t border-slate-200 rounded-b-[4px]"
      >
        <Plus size={14} />
        <span className="text-[10px] font-bold tracking-wider">ADD COLUMN</span>
      </button>
    </div>
  );
};

export default memo(TableNode);
