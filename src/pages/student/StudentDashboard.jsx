import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  FileText,
  CheckCircle,
  Briefcase,
  User,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { logoutUser } from '../../services/authService';
import { toast } from 'sonner@2.0.3';
import StudentOverview from '../../components/student/StudentOverview';
import BrowseInstitutions from '../../components/student/BrowseInstitutions';
import MyApplications from '../../components/student/MyApplications';
import AdmissionResults from '../../components/student/AdmissionResults';
import JobOpportunities from '../../components/student/JobOpportunities';
import StudentProfile from '../../components/student/StudentProfile';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { path: '/student', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/student/browse', icon: Search, label: 'Browse Institutions' },
    { path: '/student/applications', icon: FileText, label: 'My Applications' },
    { path: '/student/admissions', icon: CheckCircle, label: 'Admission Results' },
    { path: '/student/jobs', icon: Briefcase, label: 'Job Opportunities' },
    { path: '/student/profile', icon: User, label: 'My Profile' }
  ];

  const handleLogout = async () => {
    const result = await logoutUser();
    if (result.success) {
      toast.success('Logged out successfully');
      navigate('/');
    }
  };

  const isActive = (path) => {
    if (path === '/student') {
      return location.pathname === '/student';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white border-r border-slate-800
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold">Student Portal</h2>
            <p className="text-xs text-slate-400 font-medium">Career Guidance Platform</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded transition-all duration-150
                ${isActive(item.path)
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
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
        <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-slate-600 hover:text-slate-900 p-2 hover:bg-slate-100 rounded transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="border-l-4 border-emerald-600 pl-4">
                <h1 className="text-xl text-slate-900 font-bold">Student Dashboard</h1>
                <p className="text-slate-600 text-xs font-medium">Your education and career journey</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded border border-emerald-200">
              <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">Active</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <Routes>
            <Route index element={<StudentOverview />} />
            <Route path="browse" element={<BrowseInstitutions />} />
            <Route path="applications" element={<MyApplications />} />
            <Route path="admissions" element={<AdmissionResults />} />
            <Route path="jobs" element={<JobOpportunities />} />
            <Route path="profile" element={<StudentProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
