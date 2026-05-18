import React, { useState } from 'react';
import { CONCEPTS_BY_CATEGORY } from '../constants';
import { Concept } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ConceptSelectorProps {
  conceptId: number;
  setConceptId: (id: number) => void;
  setDescription: (desc: string) => void;
  category: string;
}

const ConceptSelector: React.FC<ConceptSelectorProps> = ({ conceptId, setConceptId, setDescription, category }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const conceptsForCategory = CONCEPTS_BY_CATEGORY[category] || CONCEPTS_BY_CATEGORY['Doanh nhân'];

  const handleSelect = (concept: Concept) => {
    setConceptId(concept.id);
    setDescription(concept.desc);
  }

  return (
    <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50 mb-6">
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <h3 className="text-lg font-semibold text-slate-200">Ý tưởng ({conceptsForCategory.length})</h3>
        <div className="p-1 hover:bg-slate-700 rounded-lg transition-colors">
          {isCollapsed ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronUp className="w-5 h-5 text-slate-400" />}
        </div>
      </div>
      
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="max-h-[500px] overflow-y-auto pr-2 no-scrollbar scroll-smooth">
              <div className="grid grid-cols-1 gap-3">
                {conceptsForCategory.map((concept) => (
                  <div
                    key={`${category}-${concept.id}`}
                    onClick={() => handleSelect(concept)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 flex flex-col ${
                      conceptId === concept.id
                        ? 'border-cyan-400 bg-slate-700/80 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                        : 'border-slate-700 hover:border-slate-600 hover:bg-slate-700/50'
                    }`}
                  >
                    <p className="font-bold text-base sm:text-lg text-slate-100">{concept.title}</p>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">{concept.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConceptSelector;
