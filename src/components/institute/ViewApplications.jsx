import React, { useState, useEffect } from 'react';
import { auth } from '../../config/firebase';
import { getInstitutionApplications, updateApplicationStatus } from '../../services/courseService';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Users, CheckCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function ViewApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getInstitutionApplications(userId);
      if (result.success) {
        setApplications(result.data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      await updateApplicationStatus(applicationId, status);
      toast.success(`Application ${status} successfully`);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update application');
    }
  };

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
        <h2 className="text-2xl text-gray-900 mb-2">Student Applications</h2>
        <p className="text-gray-600">Review and manage student applications</p>
      </div>

      {applications.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">No applications received yet</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <Card key={app.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">{app.courseName}</h3>
                  <p className="text-gray-600 text-sm">
                    Submitted: {new Date(app.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant={app.status === 'admitted' ? 'default' : 'secondary'}>
                  {app.status}
                </Badge>
              </div>

              {app.status === 'pending' && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleStatusUpdate(app.id, 'admitted')}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Admit
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusUpdate(app.id, 'waitlist')}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Waitlist
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleStatusUpdate(app.id, 'rejected')}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
