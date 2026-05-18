import React from 'react';

interface ActionsProps {
  onGenerate: () => void;
  onRegenerate: () => void;
  onVariations: () => void;
  isLoading: boolean;
  resultsGenerated: boolean;
  isGenerateDisabled: boolean;
}

const Actions: React.FC<ActionsProps> = ({ 
  onGenerate, 
  onRegenerate, 
  onVariations, 
  isLoading, 
  resultsGenerated,
  isGenerateDisabled
}) => {
  const primaryButtonClasses = "w-full text-white bg-gradient-to-r from-purple-500 to-cyan-400 hover:from-purple-600 hover:to-cyan-500 focus:ring-4 focus:ring-purple-400/50 font-semibold rounded-lg text-md px-5 py-3 text-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg";
  const secondaryButtonClasses = "w-full text-slate-200 bg-slate-700 hover:bg-slate-600 focus:ring-4 focus:ring-slate-600 font-semibold rounded-lg text-sm px-5 py-2.5 text-center transition-colors duration-200";

  return (
    <div className="space-y-3 pt-4 border-t border-slate-700">
      {!resultsGenerated ? (
        <button 
          onClick={onGenerate} 
          disabled={isLoading || isGenerateDisabled}
          className={primaryButtonClasses}
        >
          {isLoading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
          {isLoading ? 'Đang tạo...' : 'Tạo ảnh (2 ảnh)'}
        </button>
      ) : (
        <>
        <button 
          onClick={onGenerate} 
          disabled={isLoading || isGenerateDisabled}
          className={primaryButtonClasses}
        >
          {isLoading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
          {isLoading ? 'Đang tạo...' : 'Tạo lại từ đầu'}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onRegenerate} disabled={isLoading} className={secondaryButtonClasses}>
            Tạo lại
          </button>
          <button onClick={onVariations} disabled={isLoading} className={secondaryButtonClasses}>
            Tạo biến thể
          </button>
        </div>
        </>
      )}
    </div>
  );
};

export default Actions;