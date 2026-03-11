import React from 'react';
import { Users, Award, FileText, ClipboardList, BookOpen } from 'lucide-react';

const departments = [
  'Civil Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Electronics & Communications Engineering',
  'Computer Science and Engineering',
  'Humanities & Sciences',
  'Business Management'
];

const Faculty = () => {
  return (
    <section id="faculty" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Faculty & Academic Records
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Meet our experienced faculty and explore our academic excellence, code of conduct, audits, and placement records.
          </p>
        </div>

        {/* Department-wise Faculty */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><Users className="h-6 w-6 mr-2 text-blue-700" />Faculty by Department</h3>
          <ul className="list-disc pl-6 text-gray-700">
            {departments.map((dept, i) => <li key={i}>{dept}</li>)}
          </ul>
        </div>

        {/* Faculty List */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><ClipboardList className="h-6 w-6 mr-2 text-blue-700" />Faculty List</h3>
          <p className="text-gray-700">A detailed faculty list is available on the official website. <span className="text-blue-700">[View Faculty List]</span></p>
        </div>

        {/* Code of Conduct */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FileText className="h-6 w-6 mr-2 text-blue-700" />Code of Conduct</h3>
          <p className="text-gray-700">Our faculty and students adhere to a strict code of conduct to ensure academic integrity and a positive learning environment. <span className="text-blue-700">[Read Code of Conduct]</span></p>
        </div>

        {/* Audit */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><Award className="h-6 w-6 mr-2 text-blue-700" />Audit</h3>
          <p className="text-gray-700">Regular academic and administrative audits are conducted to maintain high standards. <span className="text-blue-700">[View Audit Reports]</span></p>
        </div>

        {/* Placement Records */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><BookOpen className="h-6 w-6 mr-2 text-blue-700" />Placement Records (2019-2023)</h3>
          <p className="text-gray-700">Our students have been placed in top companies. Detailed placement records from 2019-2023 are available. <span className="text-blue-700">[View Placement Records]</span></p>
        </div>
      </div>
    </section>
  );
};

export default Faculty;