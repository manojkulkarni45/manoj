import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Courses', count: 24 },
    { id: 'tech', name: 'Technology', count: 8 },
    { id: 'design', name: 'Design', count: 6 },
    { id: 'business', name: 'Business', count: 5 },
    { id: 'data', name: 'Data Science', count: 5 }
  ];

  const courses = [
    {
      id: 1,
      title: 'Full Stack Web Development Bootcamp',
      category: 'tech',
      instructor: 'Sarah Johnson',
      rating: 4.9,
      students: 2847,
      duration: '12 weeks',
      level: 'Beginner to Advanced',
      price: 299,
      originalPrice: 499,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
      skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      description: 'Master full-stack development from scratch with hands-on projects and real-world applications.'
    },
    {
      id: 2,
      title: 'UI/UX Design Mastery',
      category: 'design',
      instructor: 'Michael Chen',
      rating: 4.8,
      students: 1923,
      duration: '8 weeks',
      level: 'Intermediate',
      price: 249,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400&h=250&fit=crop',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      description: 'Create stunning user experiences with modern design principles and industry-standard tools.'
    },
    {
      id: 3,
      title: 'Data Science with Python',
      category: 'data',
      instructor: 'Dr. Emily Rodriguez',
      rating: 4.9,
      students: 3156,
      duration: '10 weeks',
      level: 'Intermediate',
      price: 349,
      originalPrice: 549,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      skills: ['Python', 'Pandas', 'Machine Learning', 'Data Visualization'],
      description: 'Become a data scientist with comprehensive Python training and real datasets.'
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy',
      category: 'business',
      instructor: 'Alex Thompson',
      rating: 4.7,
      students: 1654,
      duration: '6 weeks',
      level: 'Beginner',
      price: 199,
      originalPrice: 299,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      skills: ['SEO', 'Social Media', 'Analytics', 'Content Marketing'],
      description: 'Master digital marketing with proven strategies that drive real business results.'
    },
    {
      id: 5,
      title: 'Cloud Architecture on AWS',
      category: 'tech',
      instructor: 'David Kim',
      rating: 4.8,
      students: 987,
      duration: '8 weeks',
      level: 'Advanced',
      price: 399,
      originalPrice: 599,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop',
      skills: ['AWS', 'Docker', 'Kubernetes', 'DevOps'],
      description: 'Design and deploy scalable cloud solutions using industry best practices.'
    },
    {
      id: 6,
      title: 'Product Management Fundamentals',
      category: 'business',
      instructor: 'Lisa Park',
      rating: 4.6,
      students: 1234,
      duration: '7 weeks',
      level: 'Beginner',
      price: 279,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
      skills: ['Strategy', 'Roadmapping', 'Analytics', 'User Stories'],
      description: 'Learn to build and launch successful products from ideation to market.'
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-poppins font-bold text-5xl mb-6 text-surface-900 dark:text-white">
            Transform Your <span className="gradient-text">Career</span> Today
          </h1>
          <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-3xl mx-auto">
            Choose from our comprehensive catalog of expert-designed courses to accelerate your professional growth and achieve your career goals.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 mb-8 border border-surface-200 dark:border-surface-700">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 w-full lg:w-auto">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-surface-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search courses or skills..."
                  className="form-input pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-xl font-inter font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white shadow-glow'
                      : 'bg-surface-100 hover:bg-surface-200 dark:bg-surface-700 dark:hover:bg-surface-600 text-surface-700 dark:text-surface-300'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-surface-800 rounded-2xl overflow-hidden card-hover border border-surface-200 dark:border-surface-700">
              {/* Course Image */}
              <div className="relative overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    course.level === 'Advanced' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-inter text-primary-600 dark:text-primary-400 font-medium">
                    {categories.find(cat => cat.id === course.category)?.name}
                  </span>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    <span className="text-sm font-inter text-surface-600 dark:text-surface-400">
                      {course.rating}
                    </span>
                  </div>
                </div>

                <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-2">
                  {course.title}
                </h3>

                <p className="font-inter text-surface-600 dark:text-surface-400 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.skills.slice(0, 3).map((skill, index) => (
                    <span key={index} className="bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 text-xs px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                  {course.skills.length > 3 && (
                    <span className="text-xs text-surface-500 dark:text-surface-400 px-2 py-1">
                      +{course.skills.length - 3} more
                    </span>
                  )}
                </div>

                {/* Course Meta */}
                <div className="flex items-center justify-between text-sm text-surface-600 dark:text-surface-400 mb-4">
                  <span>👨‍🏫 {course.instructor}</span>
                  <span>📚 {course.students.toLocaleString()} students</span>
                </div>

                <div className="flex items-center justify-between text-sm text-surface-600 dark:text-surface-400 mb-6">
                  <span>⏱️ {course.duration}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-poppins font-bold text-surface-900 dark:text-white">
                      ${course.price}
                    </span>
                    <span className="text-sm line-through text-surface-400">
                      ${course.originalPrice}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full btn-primary">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-poppins font-semibold text-2xl text-surface-900 dark:text-white mb-2">
              No courses found
            </h3>
            <p className="font-inter text-surface-600 dark:text-surface-400 mb-6">
              Try adjusting your search criteria or browse all courses
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="btn-primary"
            >
              Show All Courses
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 text-center">
          <h3 className="font-poppins font-bold text-3xl text-white mb-4">
            Ready to Start Learning?
          </h3>
          <p className="font-inter text-primary-100 mb-6 max-w-2xl mx-auto">
            Join thousands of professionals who have transformed their careers with our expert-designed courses and personalized coaching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/ai-tools" className="bg-white text-primary-600 hover:bg-primary-50 font-inter font-semibold px-8 py-3 rounded-xl transition-all duration-300">
              Analyze My Skills
            </Link>
            <Link to="/coach-booking" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-inter font-semibold px-8 py-3 rounded-xl transition-all duration-300">
              Book a Coach
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;