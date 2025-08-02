import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AITools = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Demo results that would come from AI analysis
  const demoResults = {
    overallScore: 82,
    skills: [
      { name: 'JavaScript', level: 90, inDemand: true },
      { name: 'React', level: 85, inDemand: true },
      { name: 'Python', level: 75, inDemand: true },
      { name: 'Node.js', level: 70, inDemand: true },
      { name: 'SQL', level: 65, inDemand: true },
      { name: 'AWS', level: 60, inDemand: true },
    ],
    missingSkills: [
      { name: 'TypeScript', importance: 'High', demand: '95%' },
      { name: 'Docker', importance: 'Medium', demand: '78%' },
      { name: 'Kubernetes', importance: 'Medium', demand: '65%' },
      { name: 'GraphQL', importance: 'Low', demand: '45%' },
    ],
    careerRecommendations: [
      {
        role: 'Senior Full Stack Developer',
        match: 88,
        requirements: ['TypeScript', 'Cloud Architecture', 'Team Leadership'],
        salary: '$95K - $130K'
      },
      {
        role: 'Frontend Architect',
        match: 85,
        requirements: ['Advanced React', 'Design Systems', 'Performance Optimization'],
        salary: '$100K - $140K'
      },
      {
        role: 'DevOps Engineer',
        match: 70,
        requirements: ['Docker', 'Kubernetes', 'CI/CD Pipelines'],
        salary: '$90K - $125K'
      }
    ],
    improvements: [
      {
        category: 'Technical Skills',
        suggestion: 'Add more specific frameworks and tools to demonstrate breadth of experience',
        priority: 'High'
      },
      {
        category: 'Quantifiable Achievements',
        suggestion: 'Include metrics and numbers to show impact (e.g., "Improved load time by 40%")',
        priority: 'High'
      },
      {
        category: 'Keywords',
        suggestion: 'Optimize for ATS systems by including industry-specific keywords',
        priority: 'Medium'
      },
      {
        category: 'Format',
        suggestion: 'Consider a more modern, clean layout with better visual hierarchy',
        priority: 'Low'
      }
    ]
  };

  const handleFileUpload = (file) => {
    if (file && (file.type === 'application/pdf' || file.type === 'application/msword' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setUploadedFile(file);
    } else {
      alert('Please upload a PDF or Word document');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
  };

  const analyzeResume = () => {
    setAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  const resetAnalysis = () => {
    setUploadedFile(null);
    setShowResults(false);
    setAnalyzing(false);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-poppins font-bold text-4xl mb-4 text-surface-900 dark:text-white">
              Resume Analysis Results
            </h1>
            <p className="font-inter text-xl text-surface-600 dark:text-surface-400 mb-6">
              Here's your comprehensive career analysis powered by AI
            </p>
            <button
              onClick={resetAnalysis}
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <span>📄</span>
              <span>Analyze Another Resume</span>
            </button>
          </div>

          {/* Overall Score */}
          <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 mb-8 border border-surface-200 dark:border-surface-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-poppins font-semibold text-2xl text-surface-900 dark:text-white mb-2">
                  Overall Resume Score
                </h2>
                <p className="font-inter text-surface-600 dark:text-surface-400">
                  Based on industry standards and ATS compatibility
                </p>
              </div>
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-2">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-surface-200 dark:stroke-surface-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-primary-600"
                      strokeWidth="2"
                      strokeDasharray={`${demoResults.overallScore} 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-poppins font-bold text-2xl text-primary-600">
                      {demoResults.overallScore}%
                    </span>
                  </div>
                </div>
                <span className="font-inter text-sm text-surface-600 dark:text-surface-400">
                  Excellent
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Skills Analysis */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
              <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                📊 Skills Analysis
              </h3>
              <div className="space-y-4">
                {demoResults.skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="font-inter font-medium text-surface-900 dark:text-white">
                        {skill.name}
                      </span>
                      {skill.inDemand && (
                        <span className="bg-success-100 text-success-800 text-xs px-2 py-1 rounded-full">
                          High Demand
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <span className="font-inter text-sm text-surface-600 dark:text-surface-400 w-8">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
              <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                🎯 Skills to Develop
              </h3>
              <div className="space-y-4">
                {demoResults.missingSkills.map((skill, index) => (
                  <div key={index} className="border border-surface-200 dark:border-surface-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                        {skill.name}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        skill.importance === 'High' ? 'bg-red-100 text-red-800' :
                        skill.importance === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {skill.importance} Priority
                      </span>
                    </div>
                    <p className="font-inter text-sm text-surface-600 dark:text-surface-400">
                      Market demand: {skill.demand}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Career Recommendations */}
          <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 mb-8 border border-surface-200 dark:border-surface-700">
            <h3 className="font-poppins font-semibold text-2xl text-surface-900 dark:text-white mb-6">
              🚀 Career Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {demoResults.careerRecommendations.map((role, index) => (
                <div key={index} className="border border-surface-200 dark:border-surface-700 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white">
                      {role.role}
                    </h4>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600 mb-1">
                        {role.match}%
                      </div>
                      <div className="text-xs text-surface-500">Match</div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="font-inter text-sm text-surface-600 dark:text-surface-400 mb-2">
                      Key requirements:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {role.requirements.map((req, reqIndex) => (
                        <span key={reqIndex} className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-accent-600 font-inter font-semibold">
                    {role.salary}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Improvement Suggestions */}
          <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
            <h3 className="font-poppins font-semibold text-2xl text-surface-900 dark:text-white mb-6">
              💡 Improvement Suggestions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {demoResults.improvements.map((improvement, index) => (
                <div key={index} className="border border-surface-200 dark:border-surface-700 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white">
                      {improvement.category}
                    </h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      improvement.priority === 'High' ? 'bg-red-100 text-red-800' :
                      improvement.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {improvement.priority}
                    </span>
                  </div>
                  <p className="font-inter text-surface-600 dark:text-surface-400">
                    {improvement.suggestion}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8">
            <h3 className="font-poppins font-bold text-2xl text-white mb-4">
              Ready to Take Action?
            </h3>
            <p className="font-inter text-primary-100 mb-6">
              Get personalized coaching and courses to bridge your skill gaps
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses" className="bg-white text-primary-600 hover:bg-primary-50 font-inter font-semibold px-6 py-3 rounded-xl transition-all duration-300">
                Browse Courses
              </Link>
              <Link to="/coach-booking" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-inter font-semibold px-6 py-3 rounded-xl transition-all duration-300">
                Book a Coach
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-poppins font-bold text-5xl mb-6 text-surface-900 dark:text-white">
            AI-Powered <span className="gradient-text">Resume Analyzer</span>
          </h1>
          <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            Get instant insights on your resume, identify skill gaps, and receive personalized career recommendations powered by advanced AI.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white mb-2">
              ATS Optimization
            </h3>
            <p className="font-inter text-surface-600 dark:text-surface-400">
              Ensure your resume passes Applicant Tracking Systems
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white mb-2">
              Skill Analysis
            </h3>
            <p className="font-inter text-surface-600 dark:text-surface-400">
              Identify your strengths and areas for improvement
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white mb-2">
              Career Insights
            </h3>
            <p className="font-inter text-surface-600 dark:text-surface-400">
              Get personalized recommendations for your next role
            </p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
          {!uploadedFile ? (
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors duration-300 ${
                dragActive 
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' 
                  : 'border-surface-300 dark:border-surface-600 hover:border-primary-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="text-6xl mb-4">📄</div>
              <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-2">
                Upload Your Resume
              </h3>
              <p className="font-inter text-surface-600 dark:text-surface-400 mb-6">
                Drag and drop your resume here, or click to browse
              </p>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileInput}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="btn-primary cursor-pointer inline-flex items-center space-x-2"
              >
                <span>📁</span>
                <span>Choose File</span>
              </label>
              <p className="font-inter text-sm text-surface-500 dark:text-surface-400 mt-4">
                Supported formats: PDF, DOC, DOCX (Max 10MB)
              </p>
            </div>
          ) : (
            <div className="text-center">
              {analyzing ? (
                <div>
                  <div className="text-6xl mb-4 animate-pulse">🤖</div>
                  <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-2">
                    Analyzing Your Resume...
                  </h3>
                  <p className="font-inter text-surface-600 dark:text-surface-400 mb-6">
                    Our AI is processing your resume and generating insights
                  </p>
                  <div className="w-64 bg-surface-200 dark:bg-surface-700 rounded-full h-2 mx-auto mb-4">
                    <div className="bg-primary-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                  </div>
                  <p className="font-inter text-sm text-surface-500 dark:text-surface-400">
                    This may take a few moments...
                  </p>
                </div>
              ) : (
                <div>
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-2">
                    Resume Uploaded Successfully
                  </h3>
                  <p className="font-inter text-surface-600 dark:text-surface-400 mb-2">
                    <strong>{uploadedFile.name}</strong>
                  </p>
                  <p className="font-inter text-sm text-surface-500 dark:text-surface-400 mb-6">
                    Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={analyzeResume}
                      className="btn-primary inline-flex items-center space-x-2"
                    >
                      <span>🤖</span>
                      <span>Analyze with AI</span>
                    </button>
                    <button
                      onClick={resetAnalysis}
                      className="px-6 py-3 border border-surface-300 dark:border-surface-600 text-surface-700 dark:text-surface-300 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors duration-300"
                    >
                      Upload Different File
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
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

export default AITools;