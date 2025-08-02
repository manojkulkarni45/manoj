import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Test API connection
    const testApi = async () => {
      try {
        const response = await axios.get(`${API}/`);
        console.log('✅ Backend connected:', response.data.message);
      } catch (error) {
        console.error('❌ Backend connection failed:', error);
      }
    };
    
    testApi();
  }, []);

  const features = [
    {
      icon: "🤖",
      title: "AI Resume Analyzer",
      description: "Get instant insights on your resume with our advanced AI technology that identifies strengths and improvement areas.",
      link: "/ai-tools"
    },
    {
      icon: "📚",
      title: "Expert Courses",
      description: "Access comprehensive courses designed by industry experts to accelerate your career transformation.",
      link: "/courses"
    },
    {
      icon: "👨‍💼",
      title: "1-on-1 Coaching",
      description: "Book personalized sessions with certified career coaches to get tailored guidance for your journey.",
      link: "/coach-booking"
    },
    {
      icon: "📊",
      title: "Skill Gap Analysis",
      description: "Identify the skills you need to reach your dream role and get a personalized learning roadmap.",
      link: "/ai-tools"
    },
    {
      icon: "🎯",
      title: "Career Roadmap",
      description: "Get a step-by-step plan to transition into your desired career with realistic timelines and milestones.",
      link: "/dashboard"
    },
    {
      icon: "🏆",
      title: "Success Tracking",
      description: "Monitor your progress with detailed analytics and celebrate your achievements along the way.",
      link: "/dashboard"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Data Scientist at Google",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      quote: "Career Redefine helped me transition from marketing to data science in just 8 months. The AI tools and coaching were game-changers!"
    },
    {
      name: "Michael Chen",
      role: "Product Manager at Microsoft",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      quote: "The personalized roadmap and skill gap analysis gave me the clarity I needed to make my career pivot successful."
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer at Adobe",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      quote: "From finance to design in 6 months! The courses were practical and the coaches understood my unique challenges."
    }
  ];

  const stats = [
    { number: "10,000+", text: "Career Transformations" },
    { number: "95%", text: "Success Rate" },
    { number: "50+", text: "Expert Coaches" },
    { number: "200+", text: "Courses Available" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-surface-900 dark:via-surface-800 dark:to-surface-900">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse-slow"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'animate-slide-up' : ''}`}>
            <h1 className="font-poppins font-bold text-5xl md:text-7xl lg:text-8xl mb-6 text-shadow">
              <span className="gradient-text">Redefine Your Career,</span>
              <br />
              <span className="text-surface-800 dark:text-white">Shape Your Future</span>
            </h1>
            
            <p className="font-inter text-xl md:text-2xl text-surface-600 dark:text-surface-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your professional journey with AI-powered career guidance, expert coaching, and comprehensive courses designed for ambitious professionals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                to="/ai-tools"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
              >
                <span>🚀</span>
                <span>Analyze My Resume</span>
              </Link>
              <Link
                to="/courses"
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center space-x-2"
              >
                <span>📚</span>
                <span>Explore Courses</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className={`text-center transition-all duration-500 ${isVisible ? 'animate-slide-up' : ''}`} style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="font-poppins font-bold text-3xl md:text-4xl gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="font-inter text-surface-600 dark:text-surface-400 text-sm md:text-base">
                    {stat.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-surface-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-surface-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6 text-surface-900 dark:text-white">
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-3xl mx-auto">
              Our comprehensive platform combines cutting-edge AI technology with human expertise to accelerate your career transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white dark:bg-surface-800 rounded-2xl p-8 card-hover border border-surface-200 dark:border-surface-700"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-poppins font-semibold text-xl mb-4 text-surface-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-inter text-surface-600 dark:text-surface-400 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 inline-flex items-center text-primary-600 dark:text-primary-400 font-inter font-medium group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300">
                  Learn more
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-surface-50 dark:bg-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6 text-surface-900 dark:text-white">
              Success <span className="gradient-text">Stories</span>
            </h2>
            <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-3xl mx-auto">
              Join thousands of professionals who have successfully transformed their careers with Career Redefine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-surface-900 rounded-2xl p-8 card-hover border border-surface-200 dark:border-surface-700"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-poppins font-semibold text-lg text-surface-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="font-inter text-surface-600 dark:text-surface-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <blockquote className="font-inter text-surface-700 dark:text-surface-300 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6 text-white">
            Ready to Redefine Your Career?
          </h2>
          <p className="font-inter text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who are already transforming their careers with our AI-powered platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-primary-600 hover:bg-primary-50 font-inter font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
            >
              Start Your Journey
            </Link>
            <Link
              to="/ai-tools"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-inter font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              Try AI Tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;