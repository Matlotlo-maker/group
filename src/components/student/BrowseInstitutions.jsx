import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, auth } from '../../config/firebase';
import { getCourses, submitApplication, checkExistingApplication, countStudentApplicationsByInstitution } from '../../services/courseService';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search, Building2, BookOpen, Clock, Users, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Textarea } from '../ui/textarea';

export default function BrowseInstitutions() {
  const [institutions, setInstitutions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [filteredInstitutions, setFilteredInstitutions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [applicationNotes, setApplicationNotes] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = institutions.filter(inst =>
      inst.instituteName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.address?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInstitutions(filtered);
  }, [searchTerm, institutions]);

  const fetchData = async () => {
    try {
      // Fetch institutions
      const q = query(
        collection(db, 'users'),
        where('role', '==', 'institute'),
        where('status', '==', 'active')
      );
      const snapshot = await getDocs(q);
      const institutionsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setInstitutions(institutionsData);
      setFilteredInstitutions(institutionsData);

      // Fetch courses
      const coursesResult = await getCourses();
      if (coursesResult.success) {
        setCourses(coursesResult.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load institutions');
    } finally {
      setLoading(false);
    }
  };

  const getInstitutionCourses = (institutionId) => {
    return courses.filter(course => course.institutionId === institutionId);
  };

  const handleApplyClick = (course, institution) => {
    setSelectedCourse({ ...course, institution });
    setShowApplicationDialog(true);
    setApplicationNotes('');
  };

  const handleSubmitApplication = async () => {
    if (!selectedCourse || !auth.currentUser) return;

    setApplying(true);

    try {
      const studentId = auth.currentUser.uid;
      const courseId = selectedCourse.id;
      const institutionId = selectedCourse.institutionId;

      // Check if already applied
      const existingCheck = await checkExistingApplication(studentId, courseId);
      if (existingCheck.exists) {
        toast.error('You have already applied to this course');
        setApplying(false);
        return;
      }

      // Check max 2 applications per institution
      const countResult = await countStudentApplicationsByInstitution(studentId, institutionId);
      if (countResult.count >= 2) {
        toast.error('You can only apply to a maximum of 2 courses per institution');
        setApplying(false);
        return;
      }

      // Submit application
      const result = await submitApplication({
        studentId,
        courseId,
        institutionId,
        courseName: selectedCourse.courseName,
        institutionName: selectedCourse.institution.instituteName,
        notes: applicationNotes
      });

      if (result.success) {
        toast.success('Application submitted successfully!');
        setShowApplicationDialog(false);
        setSelectedCourse(null);
      } else {
        toast.error(result.error || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error('Failed to submit application');
    } finally {
      setApplying(false);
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
        <h2 className="text-2xl text-gray-900 mb-2">Browse Institutions</h2>
        <p className="text-gray-600">Discover institutions and apply for courses</p>
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search institutions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-6">
          {filteredInstitutions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>No institutions found</p>
            </div>
          ) : (
            filteredInstitutions.map((institution) => {
              const institutionCourses = getInstitutionCourses(institution.id);
              
              return (
                <Card key={institution.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl text-gray-900 mb-2">{institution.instituteName}</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>{institution.address}</p>
                        <p>Phone: {institution.phone}</p>
                        {institution.website && (
                          <p>
                            <a
                              href={institution.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              Visit Website
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                    <Badge variant="secondary">
                      {institutionCourses.length} Course{institutionCourses.length !== 1 ? 's' : ''}
                    </Badge>
                  </div>

                  {institutionCourses.length > 0 ? (
                    <div className="space-y-3">
                      <h4 className="text-gray-900">Available Courses:</h4>
                      <div className="grid gap-3">
                        {institutionCourses.map((course) => (
                          <div
                            key={course.id}
                            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <BookOpen className="w-5 h-5 text-blue-600" />
                                  <h5 className="text-gray-900">{course.courseName}</h5>
                                </div>
                                {course.faculty && (
                                  <p className="text-sm text-gray-600 mb-2">
                                    Faculty: {course.faculty}
                                  </p>
                                )}
                                {course.description && (
                                  <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                                )}
                                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                  {course.duration && (
                                    <div className="flex items-center gap-1">
                                      <Clock className="w-4 h-4" />
                                      <span>{course.duration}</span>
                                    </div>
                                  )}
                                  {course.capacity && (
                                    <div className="flex items-center gap-1">
                                      <Users className="w-4 h-4" />
                                      <span>{course.capacity} seats</span>
                                    </div>
                                  )}
                                </div>
                                {course.requirements && (
                                  <div className="mt-2">
                                    <p className="text-sm text-gray-600">
                                      Requirements: {JSON.stringify(course.requirements)}
                                    </p>
                                  </div>
                                )}
                              </div>
                              <Button
                                onClick={() => handleApplyClick(course, institution)}
                                size="sm"
                              >
                                <FileText className="w-4 h-4 mr-2" />
                                Apply
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No courses available at this time</p>
                  )}
                </Card>
              );
            })
          )}
        </div>
      </Card>

      <Dialog open={showApplicationDialog} onOpenChange={setShowApplicationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for Course</DialogTitle>
            <DialogDescription>
              Submit your application to {selectedCourse?.institution?.instituteName}
            </DialogDescription>
          </DialogHeader>

          {selectedCourse && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="text-gray-900 mb-1">{selectedCourse.courseName}</h4>
                <p className="text-sm text-gray-600">{selectedCourse.institution.instituteName}</p>
                {selectedCourse.faculty && (
                  <p className="text-sm text-gray-600">Faculty: {selectedCourse.faculty}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <Textarea
                  value={applicationNotes}
                  onChange={(e) => setApplicationNotes(e.target.value)}
                  placeholder="Add any additional information or qualifications..."
                  rows={4}
                />
              </div>

              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  Note: You can apply to a maximum of 2 courses per institution.
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowApplicationDialog(false)}
              disabled={applying}
            >
              Cancel
            </Button>
            <Button onClick={handleSubmitApplication} disabled={applying}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
