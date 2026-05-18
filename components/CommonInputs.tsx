import React, { useState, useEffect } from 'react';
import { OUTPUT_SIZES } from '../constants';
import { ModuleId } from '../types';
import { UploadIcon } from './icons/UploadIcon';

interface FileInputProps {
  id: string;
  label: string;
  file: File | null;
  setFile: (file: File | null) => void;
}

const FileInput: React.FC<FileInputProps> = ({ id, label, file, setFile }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1">{label}</label>
       <div className="mt-1">
        <input id={id} name={id} type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
        <label htmlFor={id} className="relative flex justify-center items-center h-48 bg-slate-700 border-2 border-slate-600 border-dashed rounded-md cursor-pointer hover:border-cyan-400 transition-colors">
          {previewUrl ? (
            <>
              <img src={previewUrl} alt="Xem trước" className="absolute inset-0 w-full h-full object-cover rounded-md" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-md">
                <span className="text-white font-semibold">Đổi ảnh</span>
              </div>
            </>
          ) : (
            <div className="space-y-1 text-center">
              <UploadIcon className="mx-auto h-10 w-10 text-slate-500" />
              <div className="flex text-sm text-slate-400">
                 <span className="relative rounded-md font-medium text-cyan-400 focus-within:outline-none">
                  <span>Tải ảnh lên</span>
                </span>
                <p className="pl-1">hoặc kéo và thả</p>
              </div>
              <p className="text-xs text-slate-500">PNG, JPG tối đa 10MB</p>
            </div>
          )}
        </label>
      </div>
    </div>
  );
};


interface CommonInputsProps {
  module: ModuleId;
  portraitFile: File | null;
  setPortraitFile: (file: File | null) => void;
  productFile: File | null;
  setProductFile: (file: File | null) => void;
  faceLock: boolean;
  setFaceLock: (locked: boolean) => void;
  outputSizeId: string;
  setOutputSizeId: (id: string) => void;
  description: string;
  setDescription: (desc: string) => void;
}

const CommonInputs: React.FC<CommonInputsProps> = (props) => {
  return (
    <div className="space-y-4">
       <h3 className="text-lg font-semibold text-slate-200">Đầu vào</h3>
       <FileInput id="portrait" label="(1) Ảnh gốc (PNG/JPG)" file={props.portraitFile} setFile={props.setPortraitFile} />
       
       {props.module === 'product' && (
         <FileInput id="product_photo" label="(1b) Ảnh sản phẩm" file={props.productFile} setFile={props.setProductFile} />
       )}

      <div className="flex items-center">
        <input
          id="face_lock"
          name="face_lock"
          type="checkbox"
          checked={props.faceLock}
          onChange={(e) => props.setFaceLock(e.target.checked)}
          className="h-4 w-4 text-cyan-500 focus:ring-cyan-500 bg-slate-700 border-slate-500 rounded"
        />
        <label htmlFor="face_lock" className="ml-2 block text-sm text-slate-300">
          Khóa gương mặt – giữ lại khuôn mặt từ ảnh gốc
        </label>
      </div>

      <div>
        <label htmlFor="output_size" className="block text-sm font-medium text-slate-300">
          (2) Kích thước ảnh
        </label>
        <select
          id="output_size"
          name="output_size"
          value={props.outputSizeId}
          onChange={(e) => props.setOutputSizeId(e.target.value)}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-slate-700 border-slate-600 text-slate-200 focus:outline-none focus:ring-cyan-400 focus:border-cyan-400 sm:text-sm rounded-md"
        >
          {OUTPUT_SIZES.map(size => (
            <option key={size.id} value={size.id} className="bg-slate-700 text-slate-200">{size.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-300">
          (3) Mô tả
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={props.description}
          onChange={(e) => props.setDescription(e.target.value)}
          placeholder="Nếu bỏ trống, sẽ tự động điền theo ý tưởng đã chọn."
          className="mt-1 block w-full shadow-sm sm:text-sm bg-slate-700 border-slate-600 rounded-md text-slate-200 placeholder-slate-500 focus:ring-cyan-400 focus:border-cyan-400"
        />
      </div>
    </div>
  );
};

export default CommonInputs;