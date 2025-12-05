import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Briefcase, Users, Calendar, TrendingUp, Eye, UserCheck } from 'lucide-react';

export default function CompanyOverview() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplicants: 0,
    interviewsScheduled: 0,
    hiredCandidates: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyStats();
  }, []);

  const fetchCompanyStats = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      // Get company's jobs
      const jobsQuery = query(
        collection(db, 'jobs'),
        where('companyId', '==', userId),
        where('status', '==', 'active')
      );
      const jobsSnapshot = await getDocs(jobsQuery);
      const jobs = jobsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Get all applicants for company's jobs
      const jobIds = jobs.map(job => job.id);
      let totalApplicants = 0;
      let interviewsScheduled = 0;
      let hiredCandidates = 0;

      if (jobIds.length > 0) {
        const applicantsSnapshot = await getDocs(collection(db, 'jobApplications'));
        const allApplicants = applicantsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        const companyApplicants = allApplicants.filter(app => jobIds.includes(app.jobId));
        totalApplicants = companyApplicants.length;
        interviewsScheduled = companyApplicants.filter(app => app.status === 'interview').length;
        hiredCandidates = companyApplicants.filter(app => app.status === 'hired').length;
      }

      setStats({
        activeJobs: jobs.length,
        totalApplicants,
        interviewsScheduled,
        hiredCandidates
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Active Job Postings',
      value: stats.activeJobs,
      icon: Briefcase,
      color: 'bg-blue-500',
      action: () => navigate('/company/jobs')
    },
    {
      title: 'Total Applicants',
      value: stats.totalApplicants,
      icon: Users,
      color: 'bg-green-500',
      action: () => navigate('/company/applicants')
    },
    {
      title: 'Interviews Scheduled',
      value: stats.interviewsScheduled,
      icon: Calendar,
      color: 'bg-orange-500',
      action: () => navigate('/company/applicants')
    },
    {
      title: 'Hired Candidates',
      value: stats.hiredCandidates,
      icon: UserCheck,
      color: 'bg-purple-500',
      action: () => navigate('/company/applicants')
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Manage your job postings and find qualified candidates</p>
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
              onClick={() => navigate('/company/jobs')}
              className="w-full justify-start"
              variant="outline"
            >
              <Briefcase className="w-5 h-5 mr-3" />
              Post a New Job
            </Button>
            <Button
              onClick={() => navigate('/company/applicants')}
              className="w-full justify-start"
              variant="outline"
            >
              <Eye className="w-5 h-5 mr-3" />
              Review Applicants
            </Button>
            <Button
              onClick={() => navigate('/company/profile')}
              className="w-full justify-start"
              variant="outline"
            >
              <Users className="w-5 h-5 mr-3" />
              Update Company Profile
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {stats.totalApplicants === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No recent activity</p>
                <Button
                  onClick={() => navigate('/company/jobs')}
                  variant="link"
                  className="mt-2"
                >
                  Post your first job
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="text-sm text-gray-700">
                    {stats.activeJobs} active job posting{stats.activeJobs !== 1 ? 's' : ''}
                  </p>
                </div>
                {stats.totalApplicants > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.totalApplicants} new applicant{stats.totalApplicants !== 1 ? 's' : ''}
                    </p>
                  </div>
                )}
                {stats.interviewsScheduled > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <p className="text-sm text-gray-700">
                      {stats.interviewsScheduled} interview{stats.interviewsScheduled !== 1 ? 's' : ''} scheduled
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>
      </div>

      {stats.totalApplicants > 0 && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg text-gray-900 mb-2">Talent Pool</h3>
              <p className="text-gray-600 mb-4">
                You have {stats.totalApplicants} qualified candidates waiting for review
              </p>
              <Button onClick={() => navigate('/company/applicants')}>
                Review Applicants <TrendingUp className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <Users className="w-12 h-12 text-purple-500" />
          </div>
        </Card>
      )}
    </div>
  );
}
