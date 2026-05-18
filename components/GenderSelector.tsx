import React, { useEffect } from 'react';
import { GENDERS } from '../constants';
import { GenderId } from '../types';

interface GenderSelectorProps {
  gender: GenderId;
  setGender: (gender: GenderId) => void;
  category: string;
  setCategory: (category: string) => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({ gender, setGender, category, setCategory }) => {
  const selectedGenderData = GENDERS.find((g) => g.id === gender);

  useEffect(() => {
    // Reset category if it's not available for the selected gender
    const currentCategories = selectedGenderData?.categories || [];
    if (!currentCategories.includes(category)) {
      setCategory(currentCategories[0]);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gender, selectedGenderData]);
  
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 text-slate-200">Giới tính</h3>
      <div className="flex bg-slate-700 rounded-lg p-1">
        {GENDERS.map((g) => (
          <button
            key={g.id}
            onClick={() => setGender(g.id)}
            className={`w-full py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none ${
              gender === g.id ? 'bg-slate-900 text-cyan-300 shadow' : 'text-slate-400 hover:bg-slate-600'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {selectedGenderData && (
        <div className="mt-4">
          <h4 className="text-md font-medium mb-2 text-slate-300">Danh mục</h4>
          <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide no-scrollbar flex-nowrap">
            {selectedGenderData.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 whitespace-nowrap flex-shrink-0 ${
                  category === cat
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-400 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GenderSelector;