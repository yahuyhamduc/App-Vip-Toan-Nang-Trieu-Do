import React, { useState } from 'react';
import ImageCompareSlider from './ImageCompareSlider';

interface ResultDisplayProps {
  results: string[];
  videoPrompt: string;
}

const ResultCard: React.FC<{ imageUrl: string; label: string }> = ({ imageUrl, label }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ket-qua-${label.toLowerCase().replace(' ', '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;

  return (
    <div className="bg-slate-700/50 p-2 rounded-lg">
      <img src={imageUrl} alt={label} className="w-full h-auto object-contain rounded-md" />
      <div className="flex justify-between items-center mt-2 px-1">
        <p className="font-semibold text-slate-300">{label}</p>
        {isIOS ? (
           <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="bg-cyan-500 text-white px-3 py-1 text-sm rounded-md hover:bg-cyan-600 transition-colors">
             Lưu ảnh
           </a>
        ) : (
          <button onClick={handleDownload} className="bg-cyan-500 text-white px-3 py-1 text-sm rounded-md hover:bg-cyan-600 transition-colors">
            Tải xuống
          </button>
        )}
      </div>
    </div>
  );
};


const ResultDisplay: React.FC<ResultDisplayProps> = ({ results, videoPrompt }) => {
  const [copied, setCopied] = useState(false);
  
  if (results.length < 2) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(videoPrompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    });
  };

  return (
    <div className="p-4 sm:p-6 w-full h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-center mb-4 text-slate-200">So sánh kết quả</h3>
        <div className="w-full max-w-2xl mx-auto aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-slate-700">
           <ImageCompareSlider imageA={results[0]} imageB={results[1]} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
        <ResultCard imageUrl={results[0]} label="Kết quả A" />
        <ResultCard imageUrl={results[1]} label="Kết quả B" />
      </div>

      {videoPrompt && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-center mb-4 text-slate-200">Gợi ý Prompt cho Video (Veo 3)</h3>
          <div className="relative bg-slate-900 p-4 pr-20 rounded-lg border border-slate-700">
            <p className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">{videoPrompt}</p>
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-1.5 px-3 rounded-md text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400"
            >
              {copied ? 'Đã sao chép!' : 'Sao chép'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;