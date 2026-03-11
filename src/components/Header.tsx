import React, { useState } from 'react';
import { Menu, X, GraduationCap, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Main navigation structure
  const navItems = [
    { name: 'Home', href: '#home' },
    {
      name: 'About Us',
      href: '#about',
      submenu: [
        { name: 'About Samskruti', href: '#about' },
        { name: 'Vision & Mission', href: '#about' },
        { name: 'Our Team', href: '#about-team' },
        { name: 'Governing Body', href: '#about-governing' },
        { name: 'Organization Chart', href: '#about-org' },
        { name: 'Right to Information', href: '#about-rti' },
        { name: 'Institute Level Committees', href: '#about-committees' },
      ],
    },
    {
      name: 'Academics',
      href: '#academics',
      submenu: [
        { name: 'Academic Overview', href: '#academics' },
        { name: 'Courses & Intake', href: '#courses' },
        { name: 'Admission Procedure', href: '#admissions' },
        { name: 'Fee Structure', href: '#fees' },
        { name: 'Academic Calendar', href: '#calendar' },
        { name: 'Rules and Regulations', href: '#rules' },
        { name: 'Syllabus', href: '#syllabus' },
        { name: 'Exam Cell', href: '#examcell' },
        { name: 'Results', href: '#results' },
      ],
    },
    {
      name: 'Departments',
      href: '#departments',
      submenu: [
        { name: 'Civil Engineering', href: '#dept-civil' },
        { name: 'EEE', href: '#dept-eee' },
        { name: 'Mechanical Engineering', href: '#dept-mech' },
        { name: 'ECE', href: '#dept-ece' },
        { name: 'CSE', href: '#dept-cse' },
        { name: 'Humanities & Sciences', href: '#dept-hs' },
        { name: 'Business Management', href: '#dept-mgmt' },
      ],
    },
    { name: 'Placements', href: '#placements' },
    {
      name: 'Alumni',
      href: '#alumni',
      submenu: [
        { name: 'About Alumni', href: '#alumni' },
        { name: 'Committee', href: '#alumni-committee' },
        { name: 'Executive Body', href: '#alumni-exec' },
        { name: 'Join Alumni', href: '#alumni-join' },
        { name: 'Members', href: '#alumni-members' },
        { name: 'Contact Information', href: '#alumni-contact' },
      ],
    },
    {
      name: 'Resources',
      href: '#resources',
      submenu: [
        { name: 'Central Library', href: '#library' },
        { name: 'Auditorium', href: '#auditorium' },
        { name: 'Seminar Hall', href: '#seminar' },
        { name: 'ATM Center', href: '#atm' },
        { name: 'Sports', href: '#sports' },
        { name: 'Internet', href: '#internet' },
        { name: 'Cafeteria', href: '#cafeteria' },
        { name: 'Transport', href: '#transport' },
        { name: 'Entrepreneur Development', href: '#edc' },
      ],
    },
    { name: 'Gallery', href: '#gallery' },
    { name: 'NAAC', href: '#naac' },
    { name: 'NIRF', href: '#nirf' },
    {
      name: 'Stakeholders',
      href: '#stakeholders',
      submenu: [
        { name: 'Student', href: '#stake-student' },
        { name: 'Teacher', href: '#stake-teacher' },
        { name: 'Alumni', href: '#stake-alumni' },
        { name: 'Employer', href: '#stake-employer' },
      ],
    },
    { name: 'Contact', href: '#contact' },
    { name: 'Student Activities', href: '#activities' },
  ];

  // Helper for dropdowns
  const handleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-2 rounded-lg">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">SCET</h1>
              <p className="text-xs text-gray-600">Excellence in Engineering</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 relative">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <a
                  href={item.href}
                  className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200 relative group flex items-center"
                  onMouseEnter={() => item.submenu && handleDropdown(item.name)}
                  onMouseLeave={() => item.submenu && handleDropdown('')}
                >
                  {item.name}
                  {item.submenu && <ChevronDown className="ml-1 h-4 w-4" />}
                </a>
                {/* Dropdown */}
                {item.submenu && openDropdown === item.name && (
                  <div
                    className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-50"
                    onMouseEnter={() => handleDropdown(item.name)}
                    onMouseLeave={() => handleDropdown('')}
                  >
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors duration-200"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <div key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-gray-700 hover:text-blue-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50 transition-colors duration-200 flex items-center"
                  >
                    {item.name}
                    {item.submenu && <ChevronDown className="ml-1 h-4 w-4" />}
                  </a>
                  {/* Mobile Dropdown */}
                  {item.submenu && (
                    <div className="pl-4">
                      {item.submenu.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block text-gray-600 hover:text-blue-700 py-1 px-2 rounded-md hover:bg-blue-50 transition-colors duration-200 text-sm"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;