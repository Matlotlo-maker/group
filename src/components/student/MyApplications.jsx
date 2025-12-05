import React, { useState, useEffect } from 'react';
import { auth } from '../../config/firebase';
import { getStudentApplications } from '../../services/courseService';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { FileText, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getStudentApplications(userId);
      if (result.success) {
        setApplications(result.data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const config = {
      pending: { variant: 'secondary', icon: Clock, label: 'Pending' },
      admitted: { variant: 'default', icon: CheckCircle, label: 'Admitted' },
      rejected: { variant: 'destructive', icon: XCircle, label: 'Rejected' },
      waitlist: { variant: 'outline', icon: AlertCircle, label: 'Waitlist' }
    };

    const statusConfig = config[status] || config.pending;
    const Icon = statusConfig.icon;

    return (
      <Badge variant={statusConfig.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {statusConfig.label}
      </Badge>
    );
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
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">My Applications</h2>
        <p className="text-gray-600">Track your course applications</p>
      </div>

      {applications.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg text-gray-900 mb-2">No Applications Yet</h3>
            <p className="text-gray-600">Start by browsing institutions and courses</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <Card key={application.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-1">{application.courseName}</h3>
                  <p className="text-gray-600">{application.institutionName}</p>
                </div>
                {getStatusBadge(application.status)}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Submitted</p>
                  <p className="text-gray-900">
                    {new Date(application.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <p className="text-gray-900 capitalize">{application.status}</p>
                </div>
              </div>

              {application.notes && (
                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm text-gray-600">Notes:</p>
                  <p className="text-sm text-gray-900">{application.notes}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Total Applications</p>
          <p className="text-2xl text-gray-900">{applications.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Admitted</p>
          <p className="text-2xl text-green-600">
            {applications.filter(a => a.status === 'admitted').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Pending</p>
          <p className="text-2xl text-yellow-600">
            {applications.filter(a => a.status === 'pending').length}
          </p>
        </Card>
      </div>
    </div>
  );
}
