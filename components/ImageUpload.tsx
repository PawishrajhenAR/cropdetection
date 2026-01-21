'use client';

import { useRef, useState } from 'react';

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
  loading: boolean;
  onReset: () => void;
}

export default function ImageUpload({
  onImageUpload,
  loading,
  onReset,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageUpload(file);
      } else {
        alert('Please upload an image file');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-3xl p-12 md:p-16 text-center transition-all duration-300 ${
          dragActive
            ? 'border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 scale-[1.02] shadow-xl'
            : 'border-green-300 bg-gradient-to-br from-green-50/50 to-emerald-50/30 hover:border-green-400 hover:bg-gradient-to-br hover:from-green-100 hover:to-emerald-100 hover:shadow-lg'
        } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="hidden"
          disabled={loading}
        />

        {loading ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-14 w-14 border-4 border-green-600 border-t-transparent mb-6 shadow-lg"></div>
            <p className="text-gray-700 text-xl font-medium">Analyzing image with AI...</p>
            <p className="text-gray-500 text-sm mt-2">This may take a few seconds</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform hover:rotate-6 transition-transform duration-300">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <p className="text-gray-800 text-xl mb-2 font-semibold">
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Click to upload</span> or drag and drop
            </p>
            <p className="text-gray-500 text-base">
              PNG, JPG, JPEG up to 10MB
            </p>
          </div>
        )}
      </div>

      {loading && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onReset();
            }}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
