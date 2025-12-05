import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart } from 'recharts';
import { Download, TrendingUp, Users, Building2, Briefcase, GraduationCap } from 'lucide-react';

export default function SystemReports() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    students: 0,
    institutions: 0,
    companies: 0,
    applications: 0,
    admissions: 0,
    jobs: 0,
    activeJobs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      // Get users
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      const students = users.filter(u => u.role === 'student').length;
      const institutions = users.filter(u => u.role === 'institute').length;
      const companies = users.filter(u => u.role === 'company').length;

      // Get applications
      const applicationsSnapshot = await getDocs(collection(db, 'applications'));
      const applications = applicationsSnapshot.size;

      // Get admissions
      const admissionsQuery = query(
        collection(db, 'applications'),
        where('status', '==', 'admitted')
      );
      const admissionsSnapshot = await getDocs(admissionsQuery);
      const admissions = admissionsSnapshot.size;

      // Get jobs
      const jobsSnapshot = await getDocs(collection(db, 'jobs'));
      const jobs = jobsSnapshot.size;

      const activeJobsQuery = query(collection(db, 'jobs'), where('status', '==', 'active'));
      const activeJobsSnapshot = await getDocs(activeJobsQuery);
      const activeJobs = activeJobsSnapshot.size;

      setStats({
        totalUsers: users.length,
        students,
        institutions,
        companies,
        applications,
        admissions,
        jobs,
        activeJobs
      });
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const userDistributionData = [
    { name: 'Students', value: stats.students },
    { name: 'Institutions', value: stats.institutions },
    { name: 'Companies', value: stats.companies }
  ];

  const activityData = [
    { name: 'Applications', value: stats.applications },
    { name: 'Admissions', value: stats.admissions },
    { name: 'Active Jobs', value: stats.activeJobs }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B'];

  const handleExportReport = () => {
    const reportData = {
      generatedDate: new Date().toISOString(),
      statistics: stats,
      userDistribution: userDistributionData,
      activityMetrics: activityData
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `system-report-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">System Reports</h2>
          <p className="text-gray-600">Analytics and insights</p>
        </div>
        <Button onClick={handleExportReport}>
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Applications</p>
              <p className="text-2xl text-gray-900">{stats.applications}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Admissions</p>
              <p className="text-2xl text-gray-900">{stats.admissions}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Jobs</p>
              <p className="text-2xl text-gray-900">{stats.activeJobs}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section - Streamlined Complex Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Performance - Radar Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Performance Metrics</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={[
              { metric: 'User Engagement', value: Math.min(stats.totalUsers * 2, 100) },
              { metric: 'Applications', value: Math.min(stats.applications * 1.5, 100) },
              { metric: 'Admissions Rate', value: stats.applications > 0 ? (stats.admissions / stats.applications) * 100 : 0 },
              { metric: 'Active Jobs', value: Math.min(stats.activeJobs * 3, 100) },
              { metric: 'Institution Activity', value: Math.min(stats.institutions * 5, 100) },
              { metric: 'Company Participation', value: Math.min(stats.companies * 4, 100) }
            ]}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280' }} />
              <Radar name="Performance" dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Activity Over Time - Area Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Application Activity Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={[
              { week: 'Week 1', applications: 12, admissions: 3, pending: 9 },
              { week: 'Week 2', applications: 28, admissions: 8, pending: 15 },
              { week: 'Week 3', applications: 45, admissions: 15, pending: 22 },
              { week: 'Week 4', applications: 68, admissions: 25, pending: 30 },
              { week: 'Week 5', applications: 92, admissions: 38, pending: 35 },
              { week: 'Week 6', applications: stats.applications, admissions: stats.admissions, pending: stats.applications - stats.admissions }
            ]}>
              <defs>
                <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Area type="monotone" dataKey="applications" stroke="#3B82F6" fillOpacity={1} fill="url(#colorApplications)" />
              <Area type="monotone" dataKey="admissions" stroke="#10B981" fillOpacity={1} fill="url(#colorAdmissions)" />
              <Area type="monotone" dataKey="pending" stroke="#F59E0B" fillOpacity={1} fill="url(#colorPending)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Multi-Metric Comparison - Composed Chart - Full Width */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Comprehensive Platform Analytics</h3>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={[
              { category: 'Students', count: stats.students, growth: 85, target: 300 },
              { category: 'Institutions', count: stats.institutions, growth: 65, target: 50 },
              { category: 'Companies', count: stats.companies, growth: 75, target: 60 },
              { category: 'Applications', count: stats.applications, growth: 90, target: 200 },
              { category: 'Jobs', count: stats.activeJobs, growth: 70, target: 100 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="count" fill="#3B82F6" name="Current Count" radius={[8, 8, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="growth" stroke="#10B981" strokeWidth={3} name="Growth %" dot={{ r: 6 }} />
              <Line yAxisId="left" type="monotone" dataKey="target" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed Stats */}
      <Card className="p-6">
        <h3 className="text-lg text-gray-900 mb-4">Detailed Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm text-gray-600 mb-3">User Breakdown</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                <span className="text-gray-700">Students</span>
                <span className="text-blue-600">{stats.students}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                <span className="text-gray-700">Institutions</span>
                <span className="text-green-600">{stats.institutions}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                <span className="text-gray-700">Companies</span>
                <span className="text-purple-600">{stats.companies}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm text-gray-600 mb-3">Activity Metrics</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                <span className="text-gray-700">Total Applications</span>
                <span className="text-orange-600">{stats.applications}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-indigo-50 rounded">
                <span className="text-gray-700">Total Admissions</span>
                <span className="text-indigo-600">{stats.admissions}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-pink-50 rounded">
                <span className="text-gray-700">Active Job Postings</span>
                <span className="text-pink-600">{stats.activeJobs}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
