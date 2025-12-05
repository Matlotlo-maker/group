import React, { useState } from 'react';
import { GraduationCap, Building2, Briefcase, Shield } from 'lucide-react';
import LoginModal from './auth/LoginModal';
import RegisterModal from './auth/RegisterModal';

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRegisterClick = (role) => {
    setSelectedRole(role);
    setShowRegister(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <span className="text-xl text-gray-900">CareerConnect Lesotho</span>
          </div>
          <button
            onClick={() => setShowLogin(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl text-gray-900 mb-6">
          Your Gateway to Education and Career Success in Lesotho
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
          Connecting high school students with higher learning institutions and graduates with career opportunities across Lesotho
        </p>
      </section>

      {/* User Type Cards */}
      <section className="container mx-auto px-4 pb-20">
        <h2 className="text-3xl text-center text-gray-900 mb-12">Join As</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Admin Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl text-center text-gray-900 mb-3">Admin</h3>
            <p className="text-gray-600 text-center mb-6">
              Manage institutions, courses, and oversee the entire platform
            </p>
            <button
              onClick={() => setShowLogin(true)}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Admin Login
            </button>
          </div>

          {/* Institute Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl text-center text-gray-900 mb-3">Institution</h3>
            <p className="text-gray-600 text-center mb-6">
              Register your institution and manage student applications
            </p>
            <button
              onClick={() => handleRegisterClick('institute')}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Register
            </button>
          </div>

          {/* Student Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl text-center text-gray-900 mb-3">Student</h3>
            <p className="text-gray-600 text-center mb-6">
              Apply to institutions and find career opportunities
            </p>
            <button
              onClick={() => handleRegisterClick('student')}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Register
            </button>
          </div>

          {/* Company Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl text-center text-gray-900 mb-3">Company</h3>
            <p className="text-gray-600 text-center mb-6">
              Post jobs and connect with qualified graduates
            </p>
            <button
              onClick={() => handleRegisterClick('company')}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Register
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center text-gray-900 mb-12">Platform Features</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Discover Institutions</h3>
              <p className="text-gray-600">
                Browse and apply to higher learning institutions across Lesotho
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Online Applications</h3>
              <p className="text-gray-600">
                Apply to multiple courses and track your application status
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">Career Placement</h3>
              <p className="text-gray-600">
                Connect with employers and find job opportunities after graduation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showRegister && (
        <RegisterModal 
          role={selectedRole} 
          onClose={() => {
            setShowRegister(false);
            setSelectedRole(null);
          }} 
        />
      )}
    </div>
  );
}
