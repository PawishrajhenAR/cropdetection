'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import AnimatedBackground from './AnimatedBackground';

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="bg-white/70 backdrop-blur-xl border-b border-green-200/50 sticky top-0 z-50 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link 
                href="/" 
                className={`text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent hover:from-green-700 hover:to-emerald-700 transition-all duration-300 ${mounted ? 'animate-slide-in-left' : 'opacity-0'}`}
              >
                🌾 Crop Disease Detection
              </Link>
              <div className="flex items-center gap-6">
                <Link
                  href="/analyze"
                  className={`px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${mounted ? 'animate-slide-in-right' : 'opacity-0'}`}
                >
                  Try It Now
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center">
              <div 
                className={`inline-block mb-6 px-4 py-2 bg-green-100/80 backdrop-blur-sm rounded-full text-green-700 text-sm font-medium border border-green-200/50 ${mounted ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'}`}
              >
                ✨ Powered by Google Gemini AI
              </div>
              <h1 
                className={`text-5xl md:text-7xl font-bold mb-6 leading-tight ${mounted ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}
              >
                <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent animate-fade-in-up">
                  Detect Crop Diseases
                </span>
                <br />
                <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 bg-clip-text text-transparent animate-fade-in-up animate-delay-300">
                  Instantly
                </span>
              </h1>
              <p 
                className={`text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto ${mounted ? 'animate-fade-in-up animate-delay-500' : 'opacity-0'}`}
              >
                Upload an image of your crop and get instant AI-powered disease detection
                with personalized fertilizer recommendations
              </p>
              <div className={mounted ? 'animate-fade-in-up animate-delay-700' : 'opacity-0'}>
                <Link
                  href="/analyze"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-semibold rounded-full hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center">
                    Get Started
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 shimmer"></span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 
                className={`text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              >
                Everything You Need
              </h2>
              <p 
                className={`text-xl text-gray-700 max-w-2xl mx-auto ${mounted ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}
              >
                Comprehensive crop health analysis powered by advanced AI
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "Crop Identification",
                  description: "Automatically identify the type of crop from just an image. Our AI recognizes hundreds of different crop varieties with high accuracy.",
                  gradient: "from-green-500 to-emerald-500",
                  bgGradient: "from-green-50 to-emerald-50",
                  border: "border-green-200",
                },
                {
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  ),
                  title: "Disease Detection",
                  description: "Detect diseases early with precision. Our AI analyzes visual symptoms and provides severity assessments to help you take timely action.",
                  gradient: "from-emerald-500 to-teal-500",
                  bgGradient: "from-emerald-50 to-teal-50",
                  border: "border-emerald-200",
                },
                {
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  ),
                  title: "Smart Recommendations",
                  description: "Get personalized fertilizer recommendations and treatment plans tailored to your specific crop and disease combination.",
                  gradient: "from-teal-500 to-green-500",
                  bgGradient: "from-teal-50 to-green-50",
                  border: "border-teal-200",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${feature.bgGradient}/80 backdrop-blur-sm rounded-3xl p-8 border ${feature.border} hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${mounted ? 'animate-scale-in' : 'opacity-0'}`}
                  style={{ animationDelay: `${(index + 1) * 0.2}s` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg transform hover:rotate-6 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 
                className={`text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              >
                How It Works
              </h2>
              <p 
                className={`text-xl text-gray-700 max-w-2xl mx-auto ${mounted ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}
              >
                Simple, fast, and accurate — get results in seconds
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((step, index) => (
                  <div 
                    key={step}
                    className="text-center"
                  >
                    <div 
                      className={`w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold shadow-xl transform hover:scale-110 hover:rotate-12 transition-all duration-300 ${mounted ? 'animate-scale-in' : 'opacity-0'}`}
                      style={{ animationDelay: `${index * 0.3}s` }}
                    >
                      {step}
                    </div>
                    <h3 
                      className={`text-xl font-bold text-gray-900 mb-3 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${index * 0.3 + 0.2}s` }}
                    >
                      {step === 1 ? 'Upload Image' : step === 2 ? 'AI Analysis' : 'Get Results'}
                    </h3>
                    <p 
                      className={`text-gray-700 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${index * 0.3 + 0.4}s` }}
                    >
                      {step === 1 
                        ? 'Simply drag and drop or click to upload a photo of your crop. Any device, any format.'
                        : step === 2
                        ? 'Our advanced AI powered by Google Gemini analyzes your image to identify the crop and detect diseases.'
                        : 'Receive detailed analysis with disease information, severity assessment, and personalized recommendations.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`bg-gradient-to-br from-green-900/90 via-emerald-900/90 to-teal-900/90 backdrop-blur-md rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden border border-green-700/50 ${mounted ? 'animate-scale-in animate-delay-500' : 'opacity-0'}`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full filter blur-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400 rounded-full filter blur-3xl"></div>
                </div>
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Powered by Advanced AI
                  </h2>
                  <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                    Our crop disease detection system leverages Google's Gemini AI, one of the most
                    advanced vision models available. It can analyze visual patterns, identify crop
                    types, detect disease symptoms, and provide expert-level recommendations — all
                    in a matter of seconds.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                      <h3 className="text-xl font-bold mb-2">High Accuracy</h3>
                      <p className="text-gray-200">
                        Trained on millions of crop images for precise identification
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                      <h3 className="text-xl font-bold mb-2">Fast Processing</h3>
                      <p className="text-gray-200">
                        Get results instantly with cloud-powered analysis
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 
                className={`text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              >
                Ready to Get Started?
              </h2>
              <p 
                className={`text-xl text-gray-700 mb-8 max-w-2xl mx-auto ${mounted ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}
              >
                Upload your crop image and get instant AI-powered analysis with personalized recommendations
              </p>
              <div className={mounted ? 'animate-fade-in-up animate-delay-500' : 'opacity-0'}>
                <Link
                  href="/analyze"
                  className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xl font-semibold rounded-full hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-2xl hover:shadow-green-500/50 transform hover:scale-110 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center">
                    Analyze Your Crop
                    <svg className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 shimmer"></span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-green-900/80 via-emerald-900/80 to-teal-900/80 backdrop-blur-md text-white py-12 relative border-t border-green-800/50">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold mb-4">🌾 Crop Disease Detection</h3>
            <p className="text-gray-300 mb-6">
              AI-powered solutions for modern agriculture
            </p>
            <p className="text-sm text-gray-400">
              © 2025 Crop Disease Detection. Built with Google Gemini AI.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}