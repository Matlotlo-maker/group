import React, { useState } from 'react';
import { X } from 'lucide-react';
import StudentRegister from './StudentRegister';
import InstituteRegister from './InstituteRegister';
import CompanyRegister from './CompanyRegister';

export default function RegisterModal({ role, onClose }) {
  const renderForm = () => {
    switch (role) {
      case 'student':
        return <StudentRegister onClose={onClose} />;
      case 'institute':
        return <InstituteRegister onClose={onClose} />;
      case 'company':
        return <CompanyRegister onClose={onClose} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>
        {renderForm()}
      </div>
    </div>
  );
}
