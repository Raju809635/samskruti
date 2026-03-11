import React from 'react';
import { Target, Eye, Heart, Lightbulb, Users, Trophy, Award, CheckCircle } from 'lucide-react';
import chairImg from '../assets/chair.jpg';
import direcImg from '../assets/direc.jpg';
import sectrateImg from '../assets/sectrate.jpg';
import princImg from '../assets/princ.jpg';

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Fostering creative thinking and cutting-edge research in engineering disciplines.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Building strong partnerships with industry, academia, and research institutions.'
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'Maintaining the highest standards in education, research, and student development.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Upholding ethical values and moral principles in all our endeavors.'
    }
  ];

  const accreditations = [
    {
      title: 'JNTUH Affiliated',
      description: 'Affiliated to Jawaharlal Nehru Technological University Hyderabad'
    },
    {
      title: 'AICTE Approved',
      description: 'All India Council for Technical Education approved programs'
    },
    {
      title: 'NAAC "A" Grade',
      description: 'National Assessment and Accreditation Council Grade A certification'
    },
    {
      title: 'IIC Recognition',
      description: 'Institution Innovation Council recognized by Ministry of Education'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome To <span className="text-blue-800">Samskruti College of Engineering & Technology</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-4">
            Founded in 2005 by St. Vincent Educational Society, Samskruti College of Engineering and Technology represents a rich tradition of excellence in technology-based education. A premier-league institution among the affiliates of JNTUH University, Accredited NAAC with 'A' Grade.
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-4">
            Samskruti Engineering, Polytechnic, Pharmacy and Business Management Institutions are located in a pollution-free environment and natural surroundings at Kondapur Village, Ghatkesar Mandal, Medchal Dist (old Ranga Reddy Dist). It is 1 Kilometer away from the Hyderabad-Warangal highway near Ghatkesar and 18 kms from Secunderabad/Hyderabad, connected by TSRTC Bus Routes from various prominent localities of Twin Cities.
          </p>
        </div>

        {/* Accreditations */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Accreditations & Recognition</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accreditations.map((accreditation, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-green-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{accreditation.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{accreditation.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Leadership Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
              <img src={chairImg} alt="Chairman" className="w-40 h-40 object-cover rounded-xl mb-4 border-4 border-blue-800" />
              <h4 className="text-xl font-bold text-blue-800 mb-1">Chairman</h4>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
              <img src={direcImg} alt="Director" className="w-40 h-40 object-cover rounded-xl mb-4 border-4 border-blue-800" />
              <h4 className="text-xl font-bold text-blue-800 mb-1">Director</h4>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
              <img src={sectrateImg} alt="Secretary" className="w-40 h-40 object-cover rounded-xl mb-4 border-4 border-blue-800" />
              <h4 className="text-xl font-bold text-blue-800 mb-1">Secretary</h4>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
              <img src={princImg} alt="Principal" className="w-40 h-40 object-cover rounded-xl mb-4 border-4 border-blue-800" />
              <h4 className="text-xl font-bold text-blue-800 mb-1">Principal</h4>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-blue-800 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide quality technical education that nurtures innovative thinking, develops technical competence, 
                and instills ethical values to create globally competitive engineers who contribute to society's advancement 
                through cutting-edge research and industry collaboration.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <Eye className="h-8 w-8 text-blue-800 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be a premier institution recognized for excellence in engineering education, research, and innovation, 
                preparing students to be leaders in emerging technologies and responsible global citizens.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl opacity-20 blur-xl"></div>
            <img
              src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Campus Building"
              className="relative w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-blue-800 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;