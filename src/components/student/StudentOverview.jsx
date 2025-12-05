import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../config/firebase';
import { getStudentApplications } from '../../services/courseService';
import { getActiveJobs } from '../../services/jobService';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { FileText, CheckCircle, Clock, Briefcase, GraduationCap, TrendingUp } from 'lucide-react';

export default function StudentOverview() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    applications: 0,
    admitted: 0,
    pending: 0,
    availableJobs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentStats();
  }, []);

  const fetchStudentStats = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      // Get applications
      const appsResult = await getStudentApplications(userId);
      if (appsResult.success) {
        const apps = appsResult.data;
        setStats(prev => ({
          ...prev,
          applications: apps.length,
          admitted: apps.filter(a => a.status === 'admitted').length,
          pending: apps.filter(a => a.status === 'pending').length
        }));
      }

      // Get available jobs
      const jobsResult = await getActiveJobs();
      if (jobsResult.success) {
        setStats(prev => ({
          ...prev,
          availableJobs: jobsResult.data.length
        }));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'My Applications',
      value: stats.applications,
      icon: FileText,
      color: 'bg-blue-500',
      action: () => navigate('/student/applications')
    },
    {
      title: 'Admitted',
      value: stats.admitted,
      icon: CheckCircle,
      color: 'bg-green-500',
      action: () => navigate('/student/admissions')
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'bg-yellow-500',
      action: () => navigate('/student/applications')
    },
    {
      title: 'Available Jobs',
      value: stats.availableJobs,
      icon: Briefcase,
      color: 'bg-purple-500',
      action: () => navigate('/student/jobs')
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Here's your academic journey overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card
            key={index}
            className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={stat.action}
          >
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 mb-1">{stat.title}</p>
            <p className="text-3xl text-gray-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/student/browse')}
              className="w-full justify-start"
              variant="outline"
            >
              <GraduationCap className="w-5 h-5 mr-3" />
              Browse Institutions & Courses
            </Button>
            <Button
              onClick={() => navigate('/student/applications')}
              className="w-full justify-start"
              variant="outline"
            >
              <FileText className="w-5 h-5 mr-3" />
              View My Applications
            </Button>
            <Button
              onClick={() => navigate('/student/jobs')}
              className="w-full justify-start"
              variant="outline"
            >
              <Briefcase className="w-5 h-5 mr-3" />
              Explore Job Opportunities
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {stats.applications === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No recent activity</p>
                <Button
                  onClick={() => navigate('/student/browse')}
                  variant="link"
                  className="mt-2"
                >
                  Start by browsing institutions
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="text-sm text-gray-700">
                    {stats.applications} application{stats.applications !== 1 ? 's' : ''} submitted
                  </p>
                </div>
                {stats.admitted > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.admitted} admission{stats.admitted !== 1 ? 's' : ''} received
                    </p>
                  </div>
                )}
                {stats.pending > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.pending} application{stats.pending !== 1 ? 's' : ''} pending
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>
      </div>

      {stats.availableJobs > 0 && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg text-gray-900 mb-2">Career Opportunities</h3>
              <p className="text-gray-600 mb-4">
                There are {stats.availableJobs} job openings available for graduates
              </p>
              <Button onClick={() => navigate('/student/jobs')}>
                Explore Jobs <TrendingUp className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <Briefcase className="w-12 h-12 text-purple-500" />
          </div>
        </Card>
      )}
    </div>
  );
}
