import React from 'react';
import { Calendar, FileText, CheckCircle, Users, Award, DollarSign } from 'lucide-react';

const Admissions = () => {
  const timeline = [
    {
      date: 'March 2024',
      title: 'Application Opens',
      description: 'Online application portal opens for all programs',
      status: 'completed'
    },
    {
      date: 'May 2024',
      title: 'Entrance Exam',
      description: 'State entrance examination (KCET) conducted',
      status: 'completed'
    },
    {
      date: 'June 2024',
      title: 'Counseling',
      description: 'Seat allotment through centralized counseling',
      status: 'active'
    },
    {
      date: 'July 2024',
      title: 'Admission Confirmation',
      description: 'Document verification and fee payment',
      status: 'upcoming'
    }
  ];

  const requirements = [
    {
      icon: FileText,
      title: 'Academic Eligibility',
      items: [
        '10+2 with Physics, Chemistry, Mathematics',
        'Minimum 45% aggregate (40% for SC/ST)',
        'Valid KCET/JEE Main/COMED-K score'
      ]
    },
    {
      icon: Award,
      title: 'Documents Required',
      items: [
        'SSLC & PUC Mark Sheets',
        'Entrance Exam Score Card',
        'Category Certificate (if applicable)',
        'Transfer Certificate'
      ]
    },
    {
      icon: DollarSign,
      title: 'Fee Structure',
      items: [
        'Tuition Fee: ₹1,20,000/year',
        'Development Fee: ₹25,000 (one-time)',
        'Hostel Fee: ₹80,000/year',
        'Scholarships available for merit students'
      ]
    }
  ];

  return (
    <section id="admissions" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-blue-800">Admissions</span> 2024
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our community of future engineers. Start your journey towards excellence with us.
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Admission Timeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${
                  item.status === 'active' 
                    ? 'ring-2 ring-blue-500 scale-105' 
                    : item.status === 'completed' 
                    ? 'bg-gradient-to-br from-green-50 to-green-100' 
                    : ''
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    item.status === 'completed' 
                      ? 'bg-green-500' 
                      : item.status === 'active' 
                      ? 'bg-blue-500' 
                      : 'bg-gray-300'
                  }`}>
                    {item.status === 'completed' ? (
                      <CheckCircle className="h-6 w-6 text-white" />
                    ) : (
                      <Calendar className="h-6 w-6 text-white" />
                    )}
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-600">{item.date}</div>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
                {item.status === 'active' && (
                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    Active
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {requirements.map((req, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="bg-gradient-to-r from-blue-800 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <req.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{req.title}</h3>
              <ul className="space-y-3">
                {req.items.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Begin Your Engineering Journey?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Take the first step towards a rewarding career in engineering. Apply now and secure your future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-800 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Apply Online
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-800 transition-all duration-300">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;