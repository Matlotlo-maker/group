import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Building,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { logoutUser } from '../../services/authService';
import { toast } from 'sonner@2.0.3';
import CompanyOverview from '../../components/company/CompanyOverview';
import ManageJobs from '../../components/company/ManageJobs';
import ViewApplicants from '../../components/company/ViewApplicants';
import CompanyProfile from '../../components/company/CompanyProfile';

export default function CompanyDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { path: '/company', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/company/jobs', icon: Briefcase, label: 'Job Postings' },
    { path: '/company/applicants', icon: Users, label: 'Applicants' },
    { path: '/company/profile', icon: Building, label: 'Profile' }
  ];

  const handleLogout = async () => {
    const result = await logoutUser();
    if (result.success) {
      toast.success('Logged out successfully');
      navigate('/');
    }
  };

  const isActive = (path) => {
    if (path === '/company') {
      return location.pathname === '/company';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-purple-900 text-white
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-purple-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl">Company Portal</h2>
            <p className="text-sm text-purple-200">Zile's Platform</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-purple-200 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive(item.path)
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-100 hover:bg-purple-800'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-purple-800">
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-purple-100 hover:text-white hover:bg-purple-800"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-600 hover:text-gray-900"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl text-gray-900">Company Dashboard</h1>
                <p className="text-gray-600">Find qualified graduates</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <Routes>
            <Route index element={<CompanyOverview />} />
            <Route path="jobs" element={<ManageJobs />} />
            <Route path="applicants" element={<ViewApplicants />} />
            <Route path="profile" element={<CompanyProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
