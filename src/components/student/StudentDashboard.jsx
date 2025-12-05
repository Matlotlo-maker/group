import React, { useState, useEffect } from 'react';
import { BookOpen, FileText, Briefcase, Settings, LogOut, GraduationCap } from 'lucide-react';
import { logoutUser, getUserData } from '../../firebase/auth';
import BrowseCourses from './BrowseCourses';
import MyApplications from './MyApplications';
import JobBoard from './JobBoard';
import StudentProfile from './StudentProfile';

export default function StudentDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [studentData, setStudentData] = useState(null);

  useEffect(() => {
    loadStudentData();
  }, [user]);

  const loadStudentData = async () => {
    const data = await getUserData(user.uid);
    setStudentData(data);
  };

  const handleLogout = async () => {
    await logoutUser();
  };

  const tabs = [
    { id: 'courses', label: 'Browse Courses', icon: BookOpen },
    { id: 'applications', label: 'My Applications', icon: FileText },
    { id: 'jobs', label: 'Job Board', icon: Briefcase },
    { id: 'profile', label: 'Profile', icon: Settings }
  ];

  if (!studentData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="text-xl text-gray-900">{studentData.firstName} {studentData.lastName}</h1>
              <p className="text-sm text-gray-600">{studentData.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-green-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <nav className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-green-600 text-green-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'courses' && <BrowseCourses studentId={user.uid} studentData={studentData} />}
        {activeTab === 'applications' && <MyApplications studentId={user.uid} studentData={studentData} onUpdate={loadStudentData} />}
        {activeTab === 'jobs' && <JobBoard studentId={user.uid} studentData={studentData} />}
        {activeTab === 'profile' && <StudentProfile studentId={user.uid} studentData={studentData} onUpdate={loadStudentData} />}
      </div>
    </div>
  );
}
