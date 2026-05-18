import React from 'react';
import ResultDisplay from './ResultDisplay';
import ImagePreview from './ImagePreview';
import { ModuleId } from '../types';
import { UploadIcon } from './icons/UploadIcon';

interface RightPanelProps {
  isLoading: boolean;
  error: string | null;
  results: string[];
  portraitFile: File | null;
  productFile: File | null;
  module: ModuleId;
  videoPrompt: string;
}

const RightPanel: React.FC<RightPanelProps> = ({ isLoading, error, results, portraitFile, productFile, module, videoPrompt }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <div className="w-16 h-16 border-4 border-slate-600 border-t-cyan-400 rounded-full animate-spin mb-4"></div>
          <h3 className="text-xl font-semibold text-cyan-400">Đang tạo kiệt tác của bạn...</h3>
          <p className="text-slate-400 mt-2">AI của chúng tôi đang thực hiện phép màu. Vui lòng chờ trong giây lát.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-red-900/50 text-red-300 p-8 rounded-2xl">
          <h3 className="text-xl font-semibold">Tạo ảnh thất bại</h3>
          <p className="mt-2 text-center">{error}</p>
        </div>
      );
    }

    if (results.length > 0) {
      return <ResultDisplay results={results} videoPrompt={videoPrompt} />;
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
         <UploadIcon className="w-16 h-16 text-slate-700 mb-4" />
        <h3 className="text-xl font-semibold text-slate-400">Khu vực xem trước</h3>
        <p className="text-slate-500 mt-2">Ảnh của bạn sẽ xuất hiện ở đây.</p>
        <div className="flex space-x-4 mt-6">
          {portraitFile && <ImagePreview file={portraitFile} label="Chân dung" />}
          {module === 'product' && productFile && <ImagePreview file={productFile} label="Sản phẩm" />}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700 min-h-[400px] lg:min-h-[calc(100vh-150px)] flex items-center justify-center">
      {renderContent()}
    </div>
  );
};

export default RightPanel;