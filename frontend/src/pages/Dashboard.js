import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    currentRole: 'Software Developer',
    targetRole: 'Senior Full Stack Developer',
    joinDate: '2024-01-15',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
  };

  const stats = [
    { label: 'Courses Completed', value: 3, icon: '📚', color: 'bg-success-100 text-success-800' },
    { label: 'Coaching Sessions', value: 2, icon: '👨‍💼', color: 'bg-blue-100 text-blue-800' },
    { label: 'Skills Acquired', value: 12, icon: '🎯', color: 'bg-accent-100 text-accent-800' },
    { label: 'Resume Score', value: 85, icon: '📄', color: 'bg-primary-100 text-primary-800' }
  ];

  const recentCourses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      progress: 85,
      status: 'In Progress',
      nextLesson: 'React Hooks Deep Dive',
      dueDate: '2024-08-10'
    },
    {
      id: 2,
      title: 'Advanced JavaScript',
      progress: 100,
      status: 'Completed',
      completedDate: '2024-07-20',
      certificate: true
    },
    {
      id: 3,
      title: 'System Design Fundamentals',
      progress: 45,
      status: 'In Progress',
      nextLesson: 'Database Scaling',
      dueDate: '2024-08-15'
    }
  ];

  const upcomingSessions = [
    {
      id: 1,
      coach: 'Sarah Johnson',
      date: '2024-08-05',
      time: '2:00 PM',
      topic: 'Career Strategy Review',
      type: 'Video Call'
    },
    {
      id: 2,
      coach: 'Michael Chen',
      date: '2024-08-12',
      time: '10:00 AM',
      topic: 'Interview Preparation',
      type: 'Video Call'
    }
  ];

  const skillsProgress = [
    { skill: 'React.js', level: 85, target: 90 },
    { skill: 'Node.js', level: 75, target: 85 },
    { skill: 'System Design', level: 60, target: 80 },
    { skill: 'Leadership', level: 40, target: 70 },
    { skill: 'AWS', level: 55, target: 75 }
  ];

  const achievements = [
    { title: 'First Course Completed', icon: '🏆', date: '2024-06-15' },
    { title: 'Perfect Resume Score', icon: '⭐', date: '2024-07-01' },
    { title: 'Skills Master', icon: '🎯', date: '2024-07-20' },
    { title: 'Coaching Champion', icon: '👨‍💼', date: '2024-07-28' }
  ];

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div className="flex items-center space-x-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h1 className="font-poppins font-bold text-3xl text-surface-900 dark:text-white">
                Welcome back, {user.name.split(' ')[0]}! 👋
              </h1>
              <p className="font-inter text-surface-600 dark:text-surface-400">
                Continue your journey from {user.currentRole} to {user.targetRole}
              </p>
            </div>
          </div>
          <div className="mt-4 lg:mt-0">
            <Link to="/ai-tools" className="btn-primary">
              Analyze Resume
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-2 mb-8 border border-surface-200 dark:border-surface-700">
          <div className="flex space-x-1">
            {[
              { id: 'overview', name: 'Overview', icon: '📊' },
              { id: 'courses', name: 'My Courses', icon: '📚' },
              { id: 'skills', name: 'Skills', icon: '🎯' },
              { id: 'coaching', name: 'Coaching', icon: '👨‍💼' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-inter font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-glow'
                    : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white hover:bg-surface-50 dark:hover:bg-surface-700'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-2xl`}>
                      {stat.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-poppins font-bold text-surface-900 dark:text-white">
                        {stat.value}{stat.label === 'Resume Score' ? '%' : ''}
                      </div>
                    </div>
                  </div>
                  <p className="font-inter text-surface-600 dark:text-surface-400 text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Courses */}
              <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
                <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                  Recent Courses
                </h3>
                <div className="space-y-4">
                  {recentCourses.slice(0, 3).map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-700 rounded-xl">
                      <div className="flex-1">
                        <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                          {course.title}
                        </h4>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex-1 bg-surface-200 dark:bg-surface-600 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                          <span className="text-sm font-inter text-surface-600 dark:text-surface-400">
                            {course.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/courses" className="mt-4 inline-flex items-center text-primary-600 dark:text-primary-400 font-inter font-medium hover:text-primary-700 dark:hover:text-primary-300">
                  View all courses
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Upcoming Sessions */}
              <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
                <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                  Upcoming Sessions
                </h3>
                <div className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div key={session.id} className="p-4 bg-surface-50 dark:bg-surface-700 rounded-xl">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                            {session.topic}
                          </h4>
                          <p className="text-sm font-inter text-surface-600 dark:text-surface-400 mt-1">
                            with {session.coach}
                          </p>
                          <p className="text-sm font-inter text-surface-600 dark:text-surface-400">
                            {session.date} at {session.time}
                          </p>
                        </div>
                        <span className="bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 text-xs px-2 py-1 rounded">
                          {session.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/coach-booking" className="mt-4 inline-flex items-center text-primary-600 dark:text-primary-400 font-inter font-medium hover:text-primary-700 dark:hover:text-primary-300">
                  Book new session
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
            <h3 className="font-poppins font-semibold text-2xl text-surface-900 dark:text-white mb-6">
              Skills Progress
            </h3>
            <div className="space-y-6">
              {skillsProgress.map((item, index) => (
                <div key={index} className="p-4 bg-surface-50 dark:bg-surface-700 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                      {item.skill}
                    </h4>
                    <div className="text-sm font-inter text-surface-600 dark:text-surface-400">
                      {item.level}% / {item.target}%
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-surface-200 dark:bg-surface-600 rounded-full h-3">
                      <div
                        className="bg-primary-600 h-3 rounded-full"
                        style={{ width: `${(item.level / item.target) * 100}%` }}
                      />
                    </div>
                    <div
                      className="absolute top-0 w-1 h-3 bg-accent-500"
                      style={{ left: `${(item.target / 100) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="space-y-6">
            {recentCourses.map((course) => (
              <div key={course.id} className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="font-inter text-surface-600 dark:text-surface-400 mt-1">
                      {course.status === 'Completed' ? `Completed on ${course.completedDate}` : 
                       `Next: ${course.nextLesson} • Due: ${course.dueDate}`}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.status === 'Completed' ? 'bg-success-100 text-success-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {course.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex-1 bg-surface-200 dark:bg-surface-600 rounded-full h-3">
                    <div
                      className="bg-primary-600 h-3 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-inter text-surface-600 dark:text-surface-400 min-w-[3rem]">
                    {course.progress}%
                  </span>
                  {course.certificate && (
                    <button className="text-accent-600 hover:text-accent-700 font-inter text-sm font-medium">
                      View Certificate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'coaching' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
              <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                Upcoming Sessions
              </h3>
              <div className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="p-4 border border-surface-200 dark:border-surface-600 rounded-xl">
                    <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                      {session.topic}
                    </h4>
                    <p className="text-sm font-inter text-surface-600 dark:text-surface-400 mt-1">
                      with {session.coach} • {session.date} at {session.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700">
              <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white mb-6">
                Recent Achievements
              </h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-surface-50 dark:bg-surface-700 rounded-xl">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <h4 className="font-inter font-medium text-surface-900 dark:text-white">
                        {achievement.title}
                      </h4>
                      <p className="text-sm font-inter text-surface-600 dark:text-surface-400">
                        {achievement.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;