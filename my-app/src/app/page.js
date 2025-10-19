'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Shield, FileText, TrendingUp, Users, Award } from 'lucide-react';
import HealthMateLogo from '../components/HealthMateLogo';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      router.push('/dashboard');
    } else {
      router.push('/auth/login');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-600/50 sticky top-0 z-50 animate-fade-in-down shadow-sm dark:shadow-gray-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3 animate-slide-in-left">
              <div className="transform hover:scale-110 transition-transform duration-300">
                <HealthMateLogo size={40} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">HealthMate</h1>
                <span className="text-sm text-gray-600 dark:text-gray-300">Your Smart Health Companion</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in-right">
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-300 font-medium">
                Login
              </Link>
              <Link href="/auth/register" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 btn-hover">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 animate-fade-in-up">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-bounce-in">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-glow">
              Your AI-Powered <br />
              <span className="text-blue-600 dark:text-blue-400 animate-pulse-slow">Health Companion</span>
            </h1>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
              Upload medical reports, get AI-powered insights and recommendations
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">
              Your AI health assistant will analyze your medical reports and provide clear explanations
            </p>
          </div>
          <div className="animate-scale-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            <button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 hover:rotate-1 btn-hover animate-float"
            >
              <Heart className="h-6 w-6 animate-pulse" />
              <span>Get Started Free</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Why Choose HealthMate?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/80 dark:bg-gray-700/80 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up glass" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
              <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
                <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Smart Report Reading
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                AI reads PDFs and images directly with advanced analysis capabilities.
              </p>
            </div>
            <div className="bg-white/80 dark:bg-gray-700/80 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up glass" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
              <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
                <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                AI-Powered Insights
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Get detailed explanations and health recommendations from advanced AI analysis.
              </p>
            </div>
            <div className="bg-white/80 dark:bg-gray-700/80 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up glass" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
              <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
                <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Health Timeline
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Track vitals manually and view your complete health journey over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              How It Works
            </h2>
          </div>
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                <span className="text-blue-600 dark:text-blue-300 font-bold">1</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Upload Your Reports
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Upload PDF or image files - lab reports, X-rays, prescriptions
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                <span className="text-green-600 dark:text-green-300 font-bold">2</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  AI Analysis
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  AI analyzes and explains medical content in simple, understandable terms
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
                <span className="text-purple-600 dark:text-purple-300 font-bold">3</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Get Insights
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Receive personalized health insights, recommendations, and actionable tips
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-blue-100 mb-8">
            Ready to take control of your health? Start your health journey today!
          </p>
          <button
            onClick={handleGetStarted}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
          >
            Start Free Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <HealthMateLogo size={32} />
            <span className="text-xl font-bold">HealthMate</span>
          </div>
          <p className="text-gray-400 mb-4">
            Your AI-powered health companion.
          </p>
          <div className="bg-yellow-900/20 border border-yellow-600 p-4 rounded-lg">
            <p className="text-yellow-200 text-sm">
              <strong>Disclaimer:</strong> AI is for understanding only, not for medical advice. 
              This AI is only for educational purposes, not for treatment. Always consult your doctor.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}