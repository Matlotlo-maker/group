import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../config/firebase';
import { getCoursesByInstitution, getInstitutionApplications } from '../../services/courseService';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { BookOpen, Users, CheckCircle, Clock, FileText, TrendingUp } from 'lucide-react';

export default function InstituteOverview() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    courses: 0,
    applications: 0,
    admitted: 0,
    pending: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      // Get courses
      const coursesResult = await getCoursesByInstitution(userId);
      if (coursesResult.success) {
        setStats(prev => ({ ...prev, courses: coursesResult.data.length }));
      }

      // Get applications
      const appsResult = await getInstitutionApplications(userId);
      if (appsResult.success) {
        const apps = appsResult.data;
        setStats(prev => ({
          ...prev,
          applications: apps.length,
          admitted: apps.filter(a => a.status === 'admitted').length,
          pending: apps.filter(a => a.status === 'pending').length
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
      title: 'Total Courses',
      value: stats.courses,
      icon: BookOpen,
      color: 'bg-blue-500',
      action: () => navigate('/institute/courses')
    },
    {
      title: 'Applications',
      value: stats.applications,
      icon: FileText,
      color: 'bg-purple-500',
      action: () => navigate('/institute/applications')
    },
    {
      title: 'Admitted',
      value: stats.admitted,
      icon: CheckCircle,
      color: 'bg-green-500',
      action: () => navigate('/institute/admissions')
    },
    {
      title: 'Pending Review',
      value: stats.pending,
      icon: Clock,
      color: 'bg-yellow-500',
      action: () => navigate('/institute/applications')
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Manage your institution's admissions</p>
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
              onClick={() => navigate('/institute/courses')}
              className="w-full justify-start"
              variant="outline"
            >
              <BookOpen className="w-5 h-5 mr-3" />
              Manage Courses
            </Button>
            <Button
              onClick={() => navigate('/institute/applications')}
              className="w-full justify-start"
              variant="outline"
            >
              <Users className="w-5 h-5 mr-3" />
              Review Applications
            </Button>
            <Button
              onClick={() => navigate('/institute/admissions')}
              className="w-full justify-start"
              variant="outline"
            >
              <CheckCircle className="w-5 h-5 mr-3" />
              Publish Admissions
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {stats.applications === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No recent activity</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <p className="text-sm text-gray-700">
                    {stats.applications} total application{stats.applications !== 1 ? 's' : ''}
                  </p>
                </div>
                {stats.pending > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.pending} application{stats.pending !== 1 ? 's' : ''} pending review
                    </p>
                  </div>
                )}
                {stats.admitted > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.admitted} student{stats.admitted !== 1 ? 's' : ''} admitted
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
