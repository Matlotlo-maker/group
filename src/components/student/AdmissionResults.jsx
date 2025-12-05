import React, { useState, useEffect } from 'react';
import { auth, db } from '../../config/firebase';
import { getStudentApplications, updateApplicationStatus } from '../../services/courseService';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { CheckCircle, Award, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';

export default function AdmissionResults() {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAdmission, setSelectedAdmission] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const fetchAdmissions = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getStudentApplications(userId);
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

  const handleAcceptAdmission = (admission) => {
    setSelectedAdmission(admission);
    setShowConfirmDialog(true);
  };

  const confirmAcceptAdmission = async () => {
    if (!selectedAdmission) return;

    setAccepting(true);

    try {
      const userId = auth.currentUser?.uid;
      
      // Get all other admissions for this student
      const result = await getStudentApplications(userId);
      if (result.success) {
        const otherAdmissions = result.data.filter(
          app => app.status === 'admitted' && app.id !== selectedAdmission.id
        );

        // Reject other admissions
        for (const admission of otherAdmissions) {
          await updateDoc(doc(db, 'applications', admission.id), {
            status: 'rejected',
            notes: 'Student accepted admission at another institution',
            updatedAt: new Date().toISOString()
          });

          // Move first waitlist student to admitted for this course
          const waitlistQuery = query(
            collection(db, 'applications'),
            where('courseId', '==', admission.courseId),
            where('status', '==', 'waitlist')
          );
          const waitlistSnapshot = await getDocs(waitlistQuery);
          
          if (!waitlistSnapshot.empty) {
            const firstWaitlist = waitlistSnapshot.docs[0];
            await updateDoc(doc(db, 'applications', firstWaitlist.id), {
              status: 'admitted',
              notes: 'Promoted from waitlist',
              updatedAt: new Date().toISOString()
            });
          }
        }

        // Mark selected admission as accepted
        await updateDoc(doc(db, 'applications', selectedAdmission.id), {
          accepted: true,
          acceptedAt: new Date().toISOString()
        });

        toast.success('Admission accepted successfully!');
        setShowConfirmDialog(false);
        fetchAdmissions();
      }
    } catch (error) {
      console.error('Error accepting admission:', error);
      toast.error('Failed to accept admission');
    } finally {
      setAccepting(false);
    }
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
        <h2 className="text-2xl text-gray-900 mb-2">Admission Results</h2>
        <p className="text-gray-600">View and accept your admissions</p>
      </div>

      {admissions.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Award className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg text-gray-900 mb-2">No Admissions Yet</h3>
            <p className="text-gray-600">Check back later for admission results</p>
          </div>
        </Card>
      ) : (
        <>
          {admissions.length > 1 && (
            <Card className="p-4 bg-yellow-50 border-yellow-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-yellow-900">Multiple Admissions</p>
                  <p className="text-sm text-yellow-700">
                    You have been admitted to multiple institutions. Please select one to accept.
                    Other admissions will be automatically declined.
                  </p>
                </div>
              </div>
            </Card>
          )}

          <div className="space-y-4">
            {admissions.map((admission) => (
              <Card key={admission.id} className="p-6 border-2 border-green-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <h3 className="text-xl text-gray-900">{admission.courseName}</h3>
                    </div>
                    <p className="text-lg text-gray-700 mb-2">{admission.institutionName}</p>
                    <Badge variant="default" className="bg-green-600">
                      Admitted
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-600">Applied On</p>
                    <p className="text-gray-900">
                      {new Date(admission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Updated</p>
                    <p className="text-gray-900">
                      {new Date(admission.updatedAt || admission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {admission.notes && (
                  <div className="mb-4 p-3 bg-green-50 rounded">
                    <p className="text-sm text-gray-600">Message from Institution:</p>
                    <p className="text-sm text-gray-900">{admission.notes}</p>
                  </div>
                )}

                {!admission.accepted && (
                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleAcceptAdmission(admission)}
                      className="flex-1"
                    >
                      Accept Admission
                    </Button>
                  </div>
                )}

                {admission.accepted && (
                  <div className="p-3 bg-green-100 rounded border border-green-300">
                    <p className="text-green-900">
                      ✓ You have accepted this admission
                    </p>
                    <p className="text-sm text-green-700">
                      Accepted on {new Date(admission.acceptedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </>
      )}

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Admission Acceptance</DialogTitle>
            <DialogDescription>
              Are you sure you want to accept this admission?
            </DialogDescription>
          </DialogHeader>

          {selectedAdmission && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="text-gray-900 mb-1">{selectedAdmission.courseName}</h4>
                <p className="text-sm text-gray-600">{selectedAdmission.institutionName}</p>
              </div>

              {admissions.length > 1 && (
                <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    Warning: Accepting this admission will automatically decline your other admissions
                    and promote waitlisted students.
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              disabled={accepting}
            >
              Cancel
            </Button>
            <Button onClick={confirmAcceptAdmission} disabled={accepting}>
              {accepting ? 'Processing...' : 'Confirm Acceptance'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
