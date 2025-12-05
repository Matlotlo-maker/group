import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Building2, Users, Briefcase, GraduationCap, TrendingUp, Clock } from 'lucide-react';

export default function AdminOverview() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalInstitutes: 0,
    totalCompanies: 0,
    totalApplications: 0,
    pendingApprovals: 0,
    activeJobs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Get all users
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Count by role
      const students = users.filter(u => u.role === 'student').length;
      const institutes = users.filter(u => u.role === 'institute').length;
      const companies = users.filter(u => u.role === 'company').length;

      // Count pending approvals
      const pending = users.filter(u => 
        (u.role === 'institute' || u.role === 'company') && u.status === 'pending'
      ).length;

      // Get applications
      const applicationsSnapshot = await getDocs(collection(db, 'applications'));
      const applications = applicationsSnapshot.size;

      // Get active jobs
      const jobsQuery = query(collection(db, 'jobs'), where('status', '==', 'active'));
      const jobsSnapshot = await getDocs(jobsQuery);
      const activeJobs = jobsSnapshot.size;

      setStats({
        totalStudents: students,
        totalInstitutes: institutes,
        totalCompanies: companies,
        totalApplications: applications,
        pendingApprovals: pending,
        activeJobs
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users,
      color: 'bg-blue-500',
      trend: '+12% from last month'
    },
    {
      title: 'Institutions',
      value: stats.totalInstitutes,
      icon: Building2,
      color: 'bg-green-500',
      trend: 'Active institutions'
    },
    {
      title: 'Companies',
      value: stats.totalCompanies,
      icon: Briefcase,
      color: 'bg-purple-500',
      trend: 'Partner companies'
    },
    {
      title: 'Applications',
      value: stats.totalApplications,
      icon: GraduationCap,
      color: 'bg-orange-500',
      trend: 'Total submitted'
    },
    {
      title: 'Pending Approvals',
      value: stats.pendingApprovals,
      icon: Clock,
      color: 'bg-yellow-500',
      trend: 'Requires action'
    },
    {
      title: 'Active Jobs',
      value: stats.activeJobs,
      icon: TrendingUp,
      color: 'bg-indigo-500',
      trend: 'Currently posted'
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
        <h2 className="text-2xl text-gray-900 mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Monitor your platform's performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-600 mb-1">{stat.title}</p>
              <p className="text-3xl text-gray-900 mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.trend}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className="text-sm text-gray-700">New student registration</p>
              <span className="text-xs text-gray-500 ml-auto">2 mins ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-gray-700">Institution approval pending</p>
              <span className="text-xs text-gray-500 ml-auto">1 hour ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <p className="text-sm text-gray-700">New job posting created</p>
              <span className="text-xs text-gray-500 ml-auto">3 hours ago</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <p className="text-blue-900">Review pending approvals</p>
              <p className="text-sm text-blue-600">{stats.pendingApprovals} items waiting</p>
            </button>
            <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <p className="text-green-900">View system reports</p>
              <p className="text-sm text-green-600">Generate analytics</p>
            </button>
            <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <p className="text-purple-900">Manage institutions</p>
              <p className="text-sm text-purple-600">Add or update records</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
