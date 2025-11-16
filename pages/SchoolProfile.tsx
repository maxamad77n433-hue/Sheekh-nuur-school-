
import React from 'react';

const SchoolProfile: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-700">Sheikh Nuur School</h1>
            <p className="text-gray-500 mt-2">Excellence in Education, Rooted in Values</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4">Vision</h3>
                <p className="text-gray-600">To be a leading educational institution that nurtures knowledgeable, ethical, and compassionate leaders for a global society.</p>
            </div>
             <div>
                <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4">Mission</h3>
                <p className="text-gray-600">To provide a holistic and high-quality education that integrates modern studies with timeless values, fostering critical thinking and a lifelong love for learning in a safe and supportive environment.</p>
            </div>
        </div>

        <div className="mt-10">
            <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4">Contact Information</h3>
            <div className="space-y-3 text-gray-600">
                <p><strong>Location:</strong> 123 Education Street, Mogadishu, Somalia</p>
                <p><strong>Phone:</strong> +252 61 000 0000</p>
                <p><strong>Email:</strong> info@sheikhnourschool.edu.so</p>
            </div>
        </div>
    </div>
  );
};

export default SchoolProfile;
