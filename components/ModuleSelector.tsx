import React from 'react';
import { MODULES } from '../constants';
import { ModuleId } from '../types';

interface ModuleSelectorProps {
  module: ModuleId;
  setModule: (module: ModuleId) => void;
}

const ModuleSelector: React.FC<ModuleSelectorProps> = ({ module, setModule }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 text-slate-200">Mô-đun</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setModule(m.id)}
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 ${
              module === m.id
                ? 'bg-gradient-to-r from-purple-500 to-cyan-400 text-white shadow-lg'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModuleSelector;