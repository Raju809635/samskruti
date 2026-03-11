import React from 'react';
import { Calendar, User, ArrowRight, Trophy, Briefcase, BookOpen, Building, MapPin } from 'lucide-react';

const News = () => {
  const newsItems = [
    {
      category: 'Achievement',
      icon: Trophy,
      title: 'SCET Students Win National Level Hackathon',
      excerpt: 'Team ByteCoders from CSE department secures first place in the National Innovation Challenge 2024...',
      date: 'June 15, 2024',
      author: 'Dr. Rajesh Kumar',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      featured: true
    },
    {
      category: 'Placement',
      icon: Briefcase,
      title: 'Record Breaking Placement Season 2024',
      excerpt: 'Over 95% students placed with highest package of ₹45 LPA from leading tech companies...',
      date: 'June 10, 2024',
      author: 'Placement Cell',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      category: 'Research',
      icon: BookOpen,
      title: 'New Research Center for AI & Machine Learning',
      excerpt: 'SCET inaugurates state-of-the-art AI research facility with industry partnerships...',
      date: 'June 5, 2024',
      author: 'Dr. Priya Sharma',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      category: 'Event',
      icon: Calendar,
      title: 'Annual Tech Fest - Innovation 2024',
      excerpt: 'Three-day technical festival featuring competitions, workshops, and industry talks...',
      date: 'May 28, 2024',
      author: 'Student Council',
      image: 'https://images.pexels.com/photos/1708936/pexels-photo-1708936.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      category: 'Achievement',
      icon: Trophy,
      title: 'Faculty Research Paper in International Journal',
      excerpt: 'Dr. Amit Patel\'s research on sustainable manufacturing published in top-tier journal...',
      date: 'May 20, 2024',
      author: 'Research Department',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      category: 'Infrastructure',
      icon: Building,
      title: 'New Smart Classrooms Inaugurated',
      excerpt: 'State-of-the-art smart classrooms with interactive displays and modern teaching aids...',
      date: 'May 15, 2024',
      author: 'Infrastructure Team',
      image: 'https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    }
  ];

  const events = [
    {
      date: '25',
      month: 'JUN',
      title: 'Industry Expert Lecture Series',
      time: '10:00 AM',
      venue: 'Main Auditorium'
    },
    {
      date: '30',
      month: 'JUN',
      title: 'Workshop on Emerging Technologies',
      time: '2:00 PM',
      venue: 'CSE Lab'
    },
    {
      date: '05',
      month: 'JUL',
      title: 'Alumni Meet 2024',
      time: '11:00 AM',
      venue: 'Campus Grounds'
    }
  ];

  return (
    <section id="news" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            News & <span className="text-blue-800">Events</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest happenings, achievements, and upcoming events at SCET.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Featured News */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Latest News</h3>
            <div className="space-y-8">
              {newsItems.map((news, index) => (
                <article
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group ${
                    news.featured ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {news.featured && (
                        <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Featured
                        </div>
                      )}
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center mb-3">
                        <div className="flex items-center bg-gradient-to-r from-blue-100 to-blue-200 px-3 py-1 rounded-full mr-3">
                          <news.icon className="h-4 w-4 text-blue-800 mr-1" />
                          <span className="text-sm font-medium text-blue-800">{news.category}</span>
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition-colors duration-200">
                        {news.title}
                      </h4>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">{news.excerpt}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="mr-4">{news.date}</span>
                          <User className="h-4 w-4 mr-1" />
                          <span>{news.author}</span>
                        </div>
                        
                        <button className="flex items-center text-blue-800 hover:text-blue-900 font-medium group">
                          Read More
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Upcoming Events</h3>
            <div className="space-y-4">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-lg p-3 text-center mr-4">
                      <div className="text-2xl font-bold">{event.date}</div>
                      <div className="text-sm">{event.month}</div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-2">{event.title}</h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {event.time}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {event.venue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-xl p-6 text-white text-center">
                <h4 className="font-bold mb-2">Want to stay updated?</h4>
                <p className="text-blue-100 text-sm mb-4">Subscribe to our newsletter for latest updates</p>
                <button className="bg-white text-blue-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;