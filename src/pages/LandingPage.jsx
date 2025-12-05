import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Building2, Briefcase, Shield, ArrowRight, CheckCircle, Target, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export default function LandingPage({ user, userRole }) {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && userRole) {
      navigate(`/${userRole}`);
    }
  }, [user, userRole, navigate]);

  const features = [
    {
      icon: GraduationCap,
      title: 'For Students',
      description: 'Discover institutions, apply for courses, and launch your career'
    },
    {
      icon: Building2,
      title: 'For Institutions',
      description: 'Manage admissions, publish courses, and connect with students'
    },
    {
      icon: Briefcase,
      title: 'For Companies',
      description: 'Find qualified graduates and post job opportunities'
    },
    {
      icon: Shield,
      title: 'Admin Control',
      description: 'Comprehensive management and oversight of the platform'
    }
  ];

  const benefits = [
    { icon: Target, text: 'Streamlined application process' },
    { icon: Users, text: 'Direct student-employer connection' },
    { icon: CheckCircle, text: 'Automated qualification matching' },
    { icon: Shield, text: 'Secure document management' },
    { icon: TrendingUp, text: 'Real-time notifications' },
    { icon: CheckCircle, text: 'Comprehensive reporting' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <span className="text-lg font-bold text-slate-900">
                  Career Guidance Platform
                </span>
                <p className="text-xs text-slate-600 font-medium">Education & Employment Portal</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => navigate('/login')} className="text-slate-700 hover:bg-slate-100">
                Login
              </Button>
              <Button onClick={() => navigate('/register')} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mb-20 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-slate-900 text-emerald-500 text-sm font-bold mb-8 border-l-4 border-emerald-600">
            PROFESSIONAL EDUCATION PLATFORM
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Education to<br />
            <span className="text-emerald-600">Employment</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl leading-relaxed font-medium">
            Connecting students with higher learning institutions and career opportunities in Lesotho.
            Professional. Direct. Efficient.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => navigate('/register')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-base h-12 px-8 font-semibold"
            >
              Register Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/login')}
              className="text-base border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white h-12 px-8 font-semibold"
            >
              Login
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 border-slate-200 hover:border-emerald-600 transition-all duration-200 floating-card"
            >
              <div className="w-14 h-14 bg-slate-900 rounded flex items-center justify-center mb-5">
                <feature.icon className="w-7 h-7 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white border border-slate-200 rounded p-8 md:p-12 mb-24 shadow-sm">
          <div className="border-l-4 border-emerald-600 pl-6 mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
              Why Career Guidance Platform?
            </h2>
            <p className="text-slate-600 text-lg font-medium">
              Professional platform. Proven results.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 border border-slate-200 rounded hover:border-emerald-600 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-emerald-600 rounded flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-slate-700 font-semibold pt-2 text-sm">{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            { number: '1000+', label: 'Active Students' },
            { number: '50+', label: 'Partner Institutions' },
            { number: '200+', label: 'Job Opportunities' }
          ].map((stat, index) => (
            <div key={index} className="text-center p-8 bg-white border border-slate-200 rounded">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                {stat.number}
              </div>
              <div className="text-slate-600 font-semibold text-sm uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-slate-900 rounded p-12 md:p-16 text-white text-center border-l-4 border-emerald-600">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl mb-10 text-slate-300 max-w-2xl mx-auto font-medium">
            Join thousands using Career Guidance Platform for education and employment
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/register')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-base h-12 px-8 font-semibold"
          >
            Create Your Account <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-24 border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">Career Guidance Platform</span>
                <p className="text-xs text-slate-400">Education & Employment Portal</p>
              </div>
            </div>
            <p className="text-slate-400 text-center text-sm">
              © 2025 Career Guidance Platform. Professional education and employment solutions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
