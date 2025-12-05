import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, Building, Phone, MapPin, Users, Briefcase, Shield } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { registerUser } from '../../services/authService';
import { toast } from 'sonner@2.0.3';

export default function Register() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('student');
  const [loading, setLoading] = useState(false);

  // Student form
  const [studentData, setStudentData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    idNumber: '',
    address: ''
  });

  // Institute form
  const [instituteData, setInstituteData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    instituteName: '',
    registrationNumber: '',
    phone: '',
    address: '',
    website: ''
  });

  // Company form
  const [companyData, setCompanyData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    registrationNumber: '',
    industry: '',
    phone: '',
    address: '',
    website: ''
  });

  // Admin form
  const [adminData, setAdminData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: ''
  });

  const handleStudentChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleInstituteChange = (e) => {
    setInstituteData({ ...instituteData, [e.target.name]: e.target.value });
  };

  const handleCompanyChange = (e) => {
    setCompanyData({ ...companyData, [e.target.name]: e.target.value });
  };

  const handleAdminChange = (e) => {
    setAdminData({ ...adminData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let email, password, confirmPassword, userData, role;

    if (activeTab === 'student') {
      email = studentData.email;
      password = studentData.password;
      confirmPassword = studentData.confirmPassword;
      userData = {
        firstName: studentData.firstName,
        lastName: studentData.lastName,
        phone: studentData.phone,
        idNumber: studentData.idNumber,
        address: studentData.address,
        applications: [],
        admissions: []
      };
      role = 'student';
    } else if (activeTab === 'institute') {
      email = instituteData.email;
      password = instituteData.password;
      confirmPassword = instituteData.confirmPassword;
      userData = {
        instituteName: instituteData.instituteName,
        registrationNumber: instituteData.registrationNumber,
        phone: instituteData.phone,
        address: instituteData.address,
        website: instituteData.website,
        faculties: [],
        courses: []
      };
      role = 'institute';
    } else if (activeTab === 'admin') {
      email = adminData.email;
      password = adminData.password;
      confirmPassword = adminData.confirmPassword;
      userData = {
        name: adminData.name,
        phone: adminData.phone
      };
      role = 'admin';
    } else {
      email = companyData.email;
      password = companyData.password;
      confirmPassword = companyData.confirmPassword;
      userData = {
        companyName: companyData.companyName,
        registrationNumber: companyData.registrationNumber,
        industry: companyData.industry,
        phone: companyData.phone,
        address: companyData.address,
        website: companyData.website,
        jobPostings: []
      };
      role = 'company';
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const result = await registerUser(email, password, userData, role);

    if (result.success) {
      toast.success('Registration successful. Please check your email to verify your account.');
      setTimeout(() => navigate('/login'), 2000);
    } else {
      toast.error(result.error || 'Failed to register');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8 border-slate-300 shadow-sm animate-scale-in">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-slate-900 rounded flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-emerald-500" />
              </div>
              <div>
                <h1 className="text-2xl text-slate-900 font-bold">Career Guidance Platform</h1>
                <p className="text-xs text-slate-600 font-medium">Education & Employment Portal</p>
              </div>
            </div>
            <div className="border-l-4 border-emerald-600 pl-4">
              <h2 className="text-xl text-slate-900 font-bold mb-1">Create Account</h2>
              <p className="text-slate-600 text-sm">Select your account type and register</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="animate-slide-up">
            <TabsList className="grid w-full grid-cols-4 mb-8 p-1 bg-slate-200 rounded">
              <TabsTrigger
                value="student"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white rounded transition-all duration-200 text-sm font-semibold"
              >
                <Users className="w-4 h-4 mr-2" />
                Student
              </TabsTrigger>
              <TabsTrigger
                value="institute"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white rounded transition-all duration-200 text-sm font-semibold"
              >
                <Building className="w-4 h-4 mr-2" />
                Institute
              </TabsTrigger>
              <TabsTrigger
                value="company"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white rounded transition-all duration-200 text-sm font-semibold"
              >
                <Briefcase className="w-4 h-4 mr-2" />
                Company
              </TabsTrigger>
              <TabsTrigger
                value="admin"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white rounded transition-all duration-200 text-sm font-semibold"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </TabsTrigger>
            </TabsList>

            {/* Student Registration */}
            <TabsContent value="student">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-slate-700 font-semibold text-sm">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={studentData.firstName}
                      onChange={handleStudentChange}
                      required
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-slate-700 font-semibold text-sm">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={studentData.lastName}
                      onChange={handleStudentChange}
                      required
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="idNumber" className="text-slate-700 font-semibold text-sm">ID Number</Label>
                  <Input
                    id="idNumber"
                    name="idNumber"
                    value={studentData.idNumber}
                    onChange={handleStudentChange}
                    required
                    className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 font-semibold text-sm">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={studentData.email}
                      onChange={handleStudentChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-slate-700 font-semibold text-sm">Phone Number</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="phone"
                      name="phone"
                      value={studentData.phone}
                      onChange={handleStudentChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="text-slate-700 font-semibold text-sm">Address</Label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="address"
                      name="address"
                      value={studentData.address}
                      onChange={handleStudentChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password" className="text-slate-700 font-semibold text-sm">Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={studentData.password}
                        onChange={handleStudentChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="text-slate-700 font-semibold text-sm">Confirm Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={studentData.confirmPassword}
                        onChange={handleStudentChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-colors"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Account...
                    </span>
                  ) : (
                    'Register as Student'
                  )}
                </Button>
              </form>
            </TabsContent>

            {/* Institute Registration */}
            <TabsContent value="institute">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="instituteName" className="text-slate-700 font-semibold text-sm">Institution Name</Label>
                  <div className="relative mt-2">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="instituteName"
                      name="instituteName"
                      value={instituteData.instituteName}
                      onChange={handleInstituteChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="registrationNumber" className="text-slate-700 font-semibold text-sm">Registration Number</Label>
                  <Input
                    id="registrationNumber"
                    name="registrationNumber"
                    value={instituteData.registrationNumber}
                    onChange={handleInstituteChange}
                    required
                    className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 font-semibold text-sm">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={instituteData.email}
                      onChange={handleInstituteChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-slate-700 font-semibold text-sm">Phone Number</Label>
                    <div className="relative mt-2">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="phone"
                        name="phone"
                        value={instituteData.phone}
                        onChange={handleInstituteChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="website" className="text-slate-700 font-semibold text-sm">Website (Optional)</Label>
                    <Input
                      id="website"
                      name="website"
                      value={instituteData.website}
                      onChange={handleInstituteChange}
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="text-slate-700 font-semibold text-sm">Address</Label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="address"
                      name="address"
                      value={instituteData.address}
                      onChange={handleInstituteChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password" className="text-slate-700 font-semibold text-sm">Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={instituteData.password}
                        onChange={handleInstituteChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="text-slate-700 font-semibold text-sm">Confirm Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={instituteData.confirmPassword}
                        onChange={handleInstituteChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-colors"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Account...
                    </span>
                  ) : (
                    'Register as Institute'
                  )}
                </Button>

                <p className="text-sm text-slate-600 text-center bg-slate-100 p-3 rounded border border-slate-300">
                  ⚠️ Institute registrations require admin approval
                </p>
              </form>
            </TabsContent>

            {/* Company Registration */}
            <TabsContent value="company">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="companyName" className="text-slate-700 font-semibold text-sm">Company Name</Label>
                  <div className="relative mt-2">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="companyName"
                      name="companyName"
                      value={companyData.companyName}
                      onChange={handleCompanyChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="registrationNumber" className="text-slate-700 font-semibold text-sm">Registration Number</Label>
                    <Input
                      id="registrationNumber"
                      name="registrationNumber"
                      value={companyData.registrationNumber}
                      onChange={handleCompanyChange}
                      required
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="industry" className="text-slate-700 font-semibold text-sm">Industry</Label>
                    <Input
                      id="industry"
                      name="industry"
                      value={companyData.industry}
                      onChange={handleCompanyChange}
                      required
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 font-semibold text-sm">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={companyData.email}
                      onChange={handleCompanyChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-slate-700 font-semibold text-sm">Phone Number</Label>
                    <div className="relative mt-2">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="phone"
                        name="phone"
                        value={companyData.phone}
                        onChange={handleCompanyChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="website" className="text-slate-700 font-semibold text-sm">Website (Optional)</Label>
                    <Input
                      id="website"
                      name="website"
                      value={companyData.website}
                      onChange={handleCompanyChange}
                      className="mt-2 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="text-slate-700 font-semibold text-sm">Address</Label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="address"
                      name="address"
                      value={companyData.address}
                      onChange={handleCompanyChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password" className="text-slate-700 font-semibold text-sm">Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={companyData.password}
                        onChange={handleCompanyChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="text-slate-700 font-semibold text-sm">Confirm Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={companyData.confirmPassword}
                        onChange={handleCompanyChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-colors"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Account...
                    </span>
                  ) : (
                    'Register as Company'
                  )}
                </Button>

                <p className="text-sm text-slate-600 text-center bg-slate-100 p-3 rounded border border-slate-300">
                  ⚠️ Company registrations require admin approval
                </p>
              </form>
            </TabsContent>

            {/* Admin Registration */}
            <TabsContent value="admin">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-slate-700 font-semibold text-sm">Full Name</Label>
                  <div className="relative mt-2">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="name"
                      name="name"
                      value={adminData.name}
                      onChange={handleAdminChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 font-semibold text-sm">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={adminData.email}
                      onChange={handleAdminChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-slate-700 font-semibold text-sm">Phone Number</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="phone"
                      name="phone"
                      value={adminData.phone}
                      onChange={handleAdminChange}
                      required
                      className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password" className="text-slate-700 font-semibold text-sm">Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={adminData.password}
                        onChange={handleAdminChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="text-slate-700 font-semibold text-sm">Confirm Password</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={adminData.confirmPassword}
                        onChange={handleAdminChange}
                        required
                        className="pl-10 h-11 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-colors"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Account...
                    </span>
                  ) : (
                    'Register as Admin'
                  )}
                </Button>

                <p className="text-sm text-slate-600 text-center bg-emerald-50 p-3 rounded border border-emerald-200">
                  🔐 Admin accounts have full system access
                </p>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-slate-600 text-sm text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline transition-colors">
                Sign In
              </Link>
            </p>

            <Link to="/" className="block text-center mt-4 text-sm text-slate-500 hover:text-slate-700 transition-colors">
              ← Back to home
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
