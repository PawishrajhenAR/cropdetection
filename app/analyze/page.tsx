'use client';

import { useState, useEffect } from 'react';
import ImageUpload from '@/components/ImageUpload';
import AnalysisResults from '@/components/AnalysisResults';
import Link from 'next/link';
import AnimatedBackground from '@/components/AnimatedBackground';

interface AnalysisData {
  crop: string;
  disease: string;
  diseaseDescription: string;
  severity: string;
  fertilizerRecommendations: string[];
  treatment: string;
}

export default function AnalyzePage() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleImageUpload = async (file: File) => {
    setLoading(true);
    setError(null);
    setAnalysis(null);

    const previewUrl = URL.createObjectURL(file);
    setUploadedImage(previewUrl);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze image');
      }

      if (data.success && data.analysis) {
        setAnalysis(data.analysis);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      setUploadedImage(null);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
    if (uploadedImage) {
      URL.revokeObjectURL(uploadedImage);
    }
    setUploadedImage(null);
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <AnimatedBackground />
      
      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="bg-white/70 backdrop-blur-xl border-b border-green-200/50 sticky top-0 z-50 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link 
                href="/" 
                className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent hover:from-green-700 hover:to-emerald-700 transition-all duration-300"
              >
                🌾 Crop Detection
              </Link>
              <Link
                href="/"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center gap-2 hover:text-green-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className={`text-center mb-12 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                Analyze Your Crop
              </h1>
              <p className="text-xl text-gray-700">
                Upload an image to detect diseases and get personalized recommendations
              </p>
            </div>

            <div className={`bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 mb-6 border border-green-200/50 ${mounted ? 'animate-scale-in' : 'opacity-0'}`}>
              <ImageUpload
                onImageUpload={handleImageUpload}
                loading={loading}
                onReset={handleReset}
              />
            </div>

            {error && (
              <div className={`bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl p-4 mb-6 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
                <p className="text-red-800">{error}</p>
              </div>
            )}

            {uploadedImage && (
              <div className={`bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-6 mb-6 border border-green-200/50 ${mounted ? 'animate-scale-in' : 'opacity-0'}`}>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Uploaded Image</h2>
                <div className="flex justify-center">
                  <img
                    src={uploadedImage}
                    alt="Uploaded crop"
                    className="max-w-full h-auto rounded-xl shadow-md max-h-96 border-4 border-green-100"
                  />
                </div>
              </div>
            )}

            {analysis && (
              <div className={mounted ? 'animate-fade-in-up' : 'opacity-0'}>
                <AnalysisResults analysis={analysis} />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}