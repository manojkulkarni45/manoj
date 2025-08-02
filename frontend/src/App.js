import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout Components
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CoachBooking from "./pages/CoachBooking";
import Dashboard from "./pages/Dashboard";

// Simple AI Tools component
const AITools = () => {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-poppins font-bold text-5xl mb-6 text-surface-900 dark:text-white">
            AI-Powered <span className="gradient-text">Resume Analyzer</span>
          </h1>
          <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            Get instant insights on your resume, identify skill gaps, and receive personalized career recommendations powered by advanced AI.
          </p>
        </div>
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
          <div className="text-center">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-2">
              Upload Your Resume
            </h3>
            <p className="font-inter text-surface-600 dark:text-surface-400 mb-6">
              Drag and drop your resume here, or click to browse
            </p>
            <button className="btn-primary inline-flex items-center space-x-2">
              <span>📁</span>
              <span>Choose File</span>
            </button>
          </div>
        </div>
        {/* Demo Note */}
        <div className="mt-8 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <div className="text-2xl">💡</div>
            <div>
              <h4 className="font-poppins font-semibold text-amber-800 dark:text-amber-200 mb-2">
                Demo Mode
              </h4>
              <p className="font-inter text-amber-700 dark:text-amber-300 text-sm">
                This is a demonstration of our AI resume analyzer. The analysis results shown are sample data to showcase the platform's capabilities. 
                To access real AI-powered analysis, please contact us for API integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App min-h-screen bg-white dark:bg-surface-900 transition-colors duration-300">
      <BrowserRouter>
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai-tools" element={<AITools />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/coach-booking" element={<CoachBooking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
