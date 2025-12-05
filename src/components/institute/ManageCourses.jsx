import React, { useState, useEffect } from 'react';
import { auth } from '../../config/firebase';
import { getCoursesByInstitution, addCourse, deleteCourse } from '../../services/courseService';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';

export default function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [formData, setFormData] = useState({
    courseName: '',
    faculty: '',
    description: '',
    duration: '',
    capacity: '',
    requirements: ''
  });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getCoursesByInstitution(userId);
      if (result.success) {
        setCourses(result.data);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    setAdding(true);

    try {
      const userId = auth.currentUser?.uid;
      const result = await addCourse({
        ...formData,
        institutionId: userId,
        capacity: parseInt(formData.capacity),
        requirements: formData.requirements ? JSON.parse(formData.requirements) : {}
      });

      if (result.success) {
        toast.success('Course added successfully!');
        setShowAddDialog(false);
        setFormData({
          courseName: '',
          faculty: '',
          description: '',
          duration: '',
          capacity: '',
          requirements: ''
        });
        fetchCourses();
      }
    } catch (error) {
      toast.error('Failed to add course');
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await deleteCourse(courseId);
      toast.success('Course deleted successfully');
      fetchCourses();
    } catch (error) {
      toast.error('Failed to delete course');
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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">Manage Courses</h2>
          <p className="text-gray-600">Add and manage your courses</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      <div className="grid gap-4">
        {courses.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg text-gray-900 mb-2">No Courses Yet</h3>
              <p className="text-gray-600 mb-4">Start by adding your first course</p>
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Course
              </Button>
            </div>
          </Card>
        ) : (
          courses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-2">{course.courseName}</h3>
                  {course.faculty && <p className="text-gray-600 mb-2">Faculty: {course.faculty}</p>}
                  {course.description && <p className="text-gray-600 mb-2">{course.description}</p>}
                  <div className="flex gap-4 text-sm text-gray-500">
                    {course.duration && <span>Duration: {course.duration}</span>}
                    {course.capacity && <span>Capacity: {course.capacity} students</span>}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeleteCourse(course.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Course</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddCourse} className="space-y-4">
            <div>
              <Label htmlFor="courseName">Course Name *</Label>
              <Input
                id="courseName"
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="faculty">Faculty</Label>
              <Input
                id="faculty"
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  placeholder="e.g., 4 years"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="capacity">Capacity</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="requirements">Requirements (JSON format, optional)</Label>
              <Textarea
                id="requirements"
                placeholder='{"minGrade": "C", "subjects": ["Math", "Science"]}'
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                rows={2}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={adding}>
                {adding ? 'Adding...' : 'Add Course'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
