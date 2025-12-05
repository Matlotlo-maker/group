import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  getDoc
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Course Management
export const addCourse = async (courseData) => {
  try {
    const docRef = await addDoc(collection(db, 'courses'), {
      ...courseData,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCourses = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'courses'));
    const courses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: courses };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCoursesByInstitution = async (institutionId) => {
  try {
    const q = query(collection(db, 'courses'), where('institutionId', '==', institutionId));
    const snapshot = await getDocs(q);
    const courses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: courses };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateCourse = async (courseId, courseData) => {
  try {
    await updateDoc(doc(db, 'courses', courseId), {
      ...courseData,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteCourse = async (courseId) => {
  try {
    await deleteDoc(doc(db, 'courses', courseId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Application Management
export const submitApplication = async (applicationData) => {
  try {
    const docRef = await addDoc(collection(db, 'applications'), {
      ...applicationData,
      status: 'pending',
      submittedAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getStudentApplications = async (studentId) => {
  try {
    const q = query(collection(db, 'applications'), where('studentId', '==', studentId));
    const snapshot = await getDocs(q);
    const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: applications };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getInstitutionApplications = async (institutionId) => {
  try {
    const q = query(collection(db, 'applications'), where('institutionId', '==', institutionId));
    const snapshot = await getDocs(q);
    const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: applications };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateApplicationStatus = async (applicationId, status, notes = '') => {
  try {
    await updateDoc(doc(db, 'applications', applicationId), {
      status,
      notes,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Check if student already applied to this course
export const checkExistingApplication = async (studentId, courseId) => {
  try {
    const q = query(
      collection(db, 'applications'),
      where('studentId', '==', studentId),
      where('courseId', '==', courseId)
    );
    const snapshot = await getDocs(q);
    return { success: true, exists: !snapshot.empty };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Count applications per institution for a student
export const countStudentApplicationsByInstitution = async (studentId, institutionId) => {
  try {
    const q = query(
      collection(db, 'applications'),
      where('studentId', '==', studentId),
      where('institutionId', '==', institutionId)
    );
    const snapshot = await getDocs(q);
    return { success: true, count: snapshot.size };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
