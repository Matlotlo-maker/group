import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Settings, LogOut, GraduationCap } from 'lucide-react';
import { logoutUser, getUserData } from '../../firebase/auth';
import ManageCourses from './ManageCourses';
import ViewApplications from './ViewApplications';
import InstituteProfile from './InstituteProfile';

export default function InstituteDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [instituteData, setInstituteData] = useState(null);

  useEffect(() => {
    loadInstituteData();
  }, [user]);

  const loadInstituteData = async () => {
    const data = await getUserData(user.uid);
    setInstituteData(data);
  };

  const handleLogout = async () => {
    await logoutUser();
  };

  const tabs = [
    { id: 'courses', label: 'Courses & Faculties', icon: BookOpen },
    { id: 'applications', label: 'Applications', icon: Users },
    { id: 'profile', label: 'Profile', icon: Settings }
  ];

  if (!instituteData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-xl text-gray-900">{instituteData.institutionName}</h1>
              <p className="text-sm text-gray-600">{instituteData.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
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
                      ? 'border-blue-600 text-blue-600'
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
        {activeTab === 'courses' && <ManageCourses instituteId={user.uid} />}
        {activeTab === 'applications' && <ViewApplications instituteId={user.uid} />}
        {activeTab === 'profile' && <InstituteProfile instituteId={user.uid} instituteData={instituteData} onUpdate={loadInstituteData} />}
      </div>
    </div>
  );
}
