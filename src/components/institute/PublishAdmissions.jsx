import React, { useState, useEffect } from 'react';
import { auth } from '../../config/firebase';
import { getInstitutionApplications } from '../../services/courseService';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle } from 'lucide-react';

export default function PublishAdmissions() {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const fetchAdmissions = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getInstitutionApplications(userId);
      if (result.success) {
        const admitted = result.data.filter(app => app.status === 'admitted');
        setAdmissions(admitted);
      }
    } catch (error) {
      console.error('Error fetching admissions:', error);
    } finally {
      setLoading(false);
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
        <h2 className="text-2xl text-gray-900 mb-2">Published Admissions</h2>
        <p className="text-gray-600">View all admitted students</p>
      </div>

      {admissions.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">No admissions published yet</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {admissions.map((admission) => (
            <Card key={admission.id} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">{admission.courseName}</h3>
                  <p className="text-gray-600 text-sm">
                    Admitted: {new Date(admission.updatedAt || admission.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant="default" className="bg-green-600">Admitted</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
