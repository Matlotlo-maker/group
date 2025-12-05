import React, { useState, useEffect } from 'react';
import { Building2, GraduationCap, Briefcase, Users, LogOut, FileText } from 'lucide-react';
import { logoutUser } from '../../firebase/auth';
import ManageInstitutions from './ManageInstitutions';
import ManageCompanies from './ManageCompanies';
import SystemReports from './SystemReports';

export default function AdminDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('institutions');

  const handleLogout = async () => {
    await logoutUser();
  };

  const tabs = [
    { id: 'institutions', label: 'Institutions', icon: Building2 },
    { id: 'companies', label: 'Companies', icon: Briefcase },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-red-600" />
            <div>
              <h1 className="text-xl text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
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
                      ? 'border-red-600 text-red-600'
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
        {activeTab === 'institutions' && <ManageInstitutions />}
        {activeTab === 'companies' && <ManageCompanies />}
        {activeTab === 'reports' && <SystemReports />}
      </div>
    </div>
  );
}
