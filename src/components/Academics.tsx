import React from 'react';
import { BookOpen, Code, Cpu, Wrench, Building, Zap, Users, Clock, Brain, Database, GraduationCap, Calendar, ClipboardList, FileText, CheckCircle, File, FileCheck2, FileWarning, FileSpreadsheet, FileSignature } from 'lucide-react';

const btechCourses = [
  'Civil Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Electronics & Communications Engineering',
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Computers Engineering',
  'Mining Engineering',
  'Artificial Intelligence and Machine Learning',
  'Artificial Intelligence and Data Science',
  'Computer Science & Engineering (AI & ML)',
  'Computer Science & Engineering (Data Science)'
];

const mtechCourses = [
  'CAD/CAM',
  'VLSID',
  'CSE',
  'EPS',
  'SE'
];

const mbaCourses = [
  'General Management',
  'Finance',
  'Marketing',
  'Human Resources'
];

const programs = [
  {
    icon: Code,
    title: 'Computer Science & Engineering',
    duration: '4 Years',
    seats: '120',
    description: 'Comprehensive program covering software development, algorithms, and system design.',
    highlights: ['Data Structures', 'Software Engineering', 'Web Development', 'Database Systems']
  },
  {
    icon: Cpu,
    title: 'Electronics & Communication',
    duration: '4 Years',
    seats: '90',
    description: 'Focus on electronic systems, communication networks, and signal processing.',
    highlights: ['Digital Electronics', 'Communication Systems', 'Microprocessors', 'Signal Processing']
  },
  {
    icon: Database,
    title: 'Information Technology',
    duration: '4 Years',
    seats: '60',
    description: 'Specialized program in IT systems, networking, and software solutions.',
    highlights: ['Network Security', 'Cloud Computing', 'Mobile Applications', 'System Administration']
  },
  {
    icon: Zap,
    title: 'Electrical & Electronics',
    duration: '4 Years',
    seats: '60',
    description: 'Power systems, control systems, and electrical machine design.',
    highlights: ['Power Systems', 'Control Systems', 'Electrical Machines', 'Power Electronics']
  },
  {
    icon: Wrench,
    title: 'Mechanical Engineering',
    duration: '4 Years',
    seats: '90',
    description: 'Traditional and modern mechanical engineering with emphasis on design.',
    highlights: ['Thermodynamics', 'Machine Design', 'Manufacturing', 'CAD/CAM']
  },
  {
    icon: Brain,
    title: 'Artificial Intelligence & ML',
    duration: '4 Years',
    seats: '60',
    description: 'Cutting-edge program in AI, machine learning, and data science.',
    highlights: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Computer Vision']
  },
  {
    icon: Database,
    title: 'Data Science',
    duration: '4 Years',
    seats: '60',
    description: 'Specialized program in data analytics, big data, and statistical modeling.',
    highlights: ['Big Data Analytics', 'Statistical Modeling', 'Data Visualization', 'Predictive Analytics']
  }
];

const postGradPrograms = [
  {
    title: 'M.Tech Programs',
    programs: ['Computer Science', 'Electronics & Communication', 'VLSI Design', 'Structural Engineering'],
    duration: '2 Years'
  },
  {
    title: 'MBA Program',
    programs: ['General Management', 'Finance', 'Marketing', 'Human Resources'],
    duration: '2 Years'
  }
];

const facilities = [
  {
    title: 'State-of-the-art Laboratories',
    description: 'Modern labs equipped with latest technology and industry-standard equipment.',
    image: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    title: 'Digital Library',
    description: 'Extensive collection of books, journals, and digital resources accessible 24/7.',
    image: 'https://images.pexels.com/photos/481516/pexels-photo-481516.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    title: 'Research Centers',
    description: 'Dedicated research facilities for innovation and advanced studies.',
    image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  }
];

const Academics = () => {
  return (
    <section id="academics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Academics at <span className="text-blue-800">Samskruti</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse academic offerings, structured to provide a strong foundation and advanced knowledge in engineering, management, and technology.
          </p>
        </div>

        {/* Academic Overview */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><BookOpen className="h-6 w-6 mr-2 text-blue-700" />Academic Overview</h3>
          <p className="text-gray-700 mb-2">Samskruti College of Engineering & Technology offers a wide range of undergraduate and postgraduate programs, designed to meet the evolving needs of industry and research. Our curriculum is regularly updated and delivered by experienced faculty, ensuring students are well-prepared for their careers.</p>
        </div>

        {/* Courses & Intake Details */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><ClipboardList className="h-6 w-6 mr-2 text-blue-700" />Courses & Intake Details</h3>
          <div className="mb-4">
            <h4 className="font-semibold text-blue-800 mb-2">B.Tech Programs</h4>
            <ul className="list-disc pl-6 text-gray-700">
              {btechCourses.map((course, i) => <li key={i}>{course}</li>)}
            </ul>
          </div>
          <div className="mb-4">
            <h4 className="font-semibold text-blue-800 mb-2">M.Tech Programs</h4>
            <ul className="list-disc pl-6 text-gray-700">
              {mtechCourses.map((course, i) => <li key={i}>{course}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">MBA Program</h4>
            <ul className="list-disc pl-6 text-gray-700">
              {mbaCourses.map((course, i) => <li key={i}>{course}</li>)}
            </ul>
          </div>
        </div>

        {/* Admission Procedure */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileText className="h-6 w-6 mr-2 text-blue-700" />Admission Procedure</h3>
          <p className="text-gray-700">Admissions are based on merit and entrance examinations as per government and university norms. For detailed procedure, visit the Admissions section or contact the college office.</p>
        </div>

        {/* Fee Structure */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileSpreadsheet className="h-6 w-6 mr-2 text-blue-700" />Fee Structure</h3>
          <p className="text-gray-700">Fee details for all programs are available at the college office and on the official website. Scholarships and financial aid are available for eligible students.</p>
        </div>

        {/* Academic Calendar */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><Calendar className="h-6 w-6 mr-2 text-blue-700" />Academic Calendar</h3>
          <p className="text-gray-700">The academic calendar is published at the start of each academic year and includes important dates for classes, exams, and holidays. <span className="text-blue-700">[View Academic Calendar]</span></p>
        </div>

        {/* Rules and Regulations */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileWarning className="h-6 w-6 mr-2 text-blue-700" />Rules and Regulations</h3>
          <p className="text-gray-700">All students are expected to adhere to the college's rules and regulations, which are designed to maintain discipline and academic integrity. <span className="text-blue-700">[Read More]</span></p>
        </div>

        {/* Syllabus */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileCheck2 className="h-6 w-6 mr-2 text-blue-700" />Syllabus</h3>
          <p className="text-gray-700">Syllabus for all programs is available on the official website and can be accessed by students at any time. <span className="text-blue-700">[Download Syllabus]</span></p>
        </div>

        {/* Exam Cell */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileSignature className="h-6 w-6 mr-2 text-blue-700" />Exam Cell</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>External Time Tables</li>
            <li>MID Time Tables</li>
            <li>Exam Notifications</li>
          </ul>
        </div>

        {/* Results */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><Users className="h-6 w-6 mr-2 text-blue-700" />Results</h3>
          <p className="text-gray-700">Results are published online and on the college notice board after the completion of examinations. <span className="text-blue-700">[View Results]</span></p>
        </div>

        {/* Statutory Info */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileText className="h-6 w-6 mr-2 text-blue-700" />Statutory Information</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>AICTE EOA's</li>
            <li>Affiliation Letters</li>
            <li>Mandatory Disclosure</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Academics;