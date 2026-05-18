
import React, { useState, useEffect } from 'react';

interface ImagePreviewProps {
  file: File;
  label: string;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ file, label }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  if (!previewUrl) return null;

  return (
    <div className="text-center">
      <img src={previewUrl} alt={label} className="w-24 h-24 object-cover rounded-lg shadow-md" />
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
};

export default ImagePreview;
   