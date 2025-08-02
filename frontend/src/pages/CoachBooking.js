import React, { useState } from 'react';

const CoachBooking = () => {
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingStep, setBookingStep] = useState(1);

  const coaches = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Senior Career Coach',
      specialties: ['Tech Transitions', 'Leadership', 'Salary Negotiation'],
      experience: '8+ years',
      rating: 4.9,
      reviews: 127,
      price: 89,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      bio: 'Former Google Product Manager turned career coach. Specializes in helping professionals transition into tech roles and advance their careers.',
      availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Executive Coach',
      specialties: ['Executive Leadership', 'Career Strategy', 'Interview Prep'],
      experience: '12+ years',
      rating: 4.8,
      reviews: 203,
      price: 119,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      bio: 'Former McKinsey consultant with expertise in executive coaching and strategic career planning for C-suite professionals.',
      availability: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Design Career Coach',
      specialties: ['UX/UI Careers', 'Portfolio Review', 'Creative Industries'],
      experience: '6+ years',
      rating: 4.9,
      reviews: 89,
      price: 79,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      bio: 'Lead Designer at Adobe with a passion for helping designers break into top tech companies and build standout portfolios.',
      availability: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat']
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Data Science Coach',
      specialties: ['Data Science', 'Machine Learning', 'Analytics'],
      experience: '10+ years',
      rating: 4.8,
      reviews: 156,
      price: 99,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      bio: 'Senior Data Scientist at Netflix. Helps professionals transition into data science roles and advance their technical careers.',
      availability: ['Mon', 'Tue', 'Thu', 'Fri', 'Sun']
    }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const handleCoachSelect = (coach) => {
    setSelectedCoach(coach);
    setBookingStep(2);
  };

  const handleBooking = () => {
    // Simulate booking process
    alert(`Booking confirmed with ${selectedCoach.name} on ${selectedDate} at ${selectedTime}`);
    setBookingStep(3);
  };

  if (bookingStep === 3) {
    return (
      <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700 text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="font-poppins font-bold text-3xl text-surface-900 dark:text-white mb-4">
              Booking Confirmed!
            </h2>
            <p className="font-inter text-surface-600 dark:text-surface-400 mb-6">
              Your session with <strong>{selectedCoach.name}</strong> is confirmed for{' '}
              <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
            </p>
            <div className="bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-800 rounded-xl p-4 mb-6">
              <p className="font-inter text-success-800 dark:text-success-200 text-sm">
                📧 A confirmation email has been sent with the meeting link and preparation materials.
              </p>
            </div>
            <button 
              onClick={() => {
                setBookingStep(1);
                setSelectedCoach(null);
                setSelectedDate('');
                setSelectedTime('');
              }}
              className="btn-primary"
            >
              Book Another Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-poppins font-bold text-5xl mb-6 text-surface-900 dark:text-white">
            Book Your <span className="gradient-text">Career Coach</span>
          </h1>
          <p className="font-inter text-xl text-surface-600 dark:text-surface-400 max-w-3xl mx-auto">
            Get personalized guidance from industry experts who have helped thousands of professionals achieve their career goals.
          </p>
        </div>

        {bookingStep === 1 && (
          <>
            {/* Coach Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coaches.map((coach) => (
                <div key={coach.id} className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-200 dark:border-surface-700 card-hover">
                  <div className="flex items-start space-x-4 mb-4">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white">
                        {coach.name}
                      </h3>
                      <p className="font-inter text-surface-600 dark:text-surface-400 mb-2">
                        {coach.title}
                      </p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                          <span className="font-inter text-surface-600 dark:text-surface-400">
                            {coach.rating} ({coach.reviews} reviews)
                          </span>
                        </div>
                        <span className="font-inter text-surface-600 dark:text-surface-400">
                          {coach.experience}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-poppins font-bold text-surface-900 dark:text-white">
                        ${coach.price}
                      </div>
                      <div className="text-sm font-inter text-surface-600 dark:text-surface-400">
                        per session
                      </div>
                    </div>
                  </div>

                  <p className="font-inter text-surface-600 dark:text-surface-400 text-sm mb-4">
                    {coach.bio}
                  </p>

                  {/* Specialties */}
                  <div className="mb-4">
                    <h4 className="font-inter font-medium text-surface-900 dark:text-white mb-2">
                      Specialties:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {coach.specialties.map((specialty, index) => (
                        <span key={index} className="bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 text-xs px-2 py-1 rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="mb-6">
                    <h4 className="font-inter font-medium text-surface-900 dark:text-white mb-2">
                      Available:
                    </h4>
                    <div className="flex space-x-1">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                        <span
                          key={day}
                          className={`text-xs px-2 py-1 rounded ${
                            coach.availability.includes(day)
                              ? 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200'
                              : 'bg-surface-100 text-surface-400 dark:bg-surface-700 dark:text-surface-500'
                          }`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleCoachSelect(coach)}
                    className="w-full btn-primary"
                  >
                    Select Coach
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {bookingStep === 2 && selectedCoach && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-surface-800 rounded-2xl p-8 border border-surface-200 dark:border-surface-700">
              {/* Selected Coach Info */}
              <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-surface-200 dark:border-surface-700">
                <img
                  src={selectedCoach.image}
                  alt={selectedCoach.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-surface-900 dark:text-white">
                    {selectedCoach.name}
                  </h3>
                  <p className="font-inter text-surface-600 dark:text-surface-400">
                    {selectedCoach.title}
                  </p>
                  <p className="font-inter text-surface-900 dark:text-white font-semibold">
                    ${selectedCoach.price} per session
                  </p>
                </div>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="form-label">Select Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Time Selection */}
              <div className="mb-8">
                <label className="form-label">Select Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-lg border font-inter transition-all duration-300 ${
                        selectedTime === time
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'border-surface-300 dark:border-surface-600 text-surface-700 dark:text-surface-300 hover:border-primary-400'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Session Details */}
              <div className="bg-surface-50 dark:bg-surface-700 rounded-xl p-4 mb-6">
                <h4 className="font-poppins font-semibold text-surface-900 dark:text-white mb-2">
                  Session Includes:
                </h4>
                <ul className="space-y-1 text-sm font-inter text-surface-600 dark:text-surface-400">
                  <li>✅ 60-minute 1-on-1 session</li>
                  <li>✅ Personalized career action plan</li>
                  <li>✅ Resume/LinkedIn review</li>
                  <li>✅ Follow-up resources and templates</li>
                  <li>✅ Email support for 1 week after session</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setBookingStep(1)}
                  className="flex-1 px-6 py-3 border border-surface-300 dark:border-surface-600 text-surface-700 dark:text-surface-300 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors duration-300 font-inter font-medium"
                >
                  Back to Coaches
                </button>
                <button
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedTime}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoachBooking;