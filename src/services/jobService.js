import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Job Management
export const createJob = async (jobData) => {
  try {
    const docRef = await addDoc(collection(db, 'jobs'), {
      ...jobData,
      status: 'active',
      createdAt: new Date().toISOString(),
      applications: []
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getJobs = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'jobs'));
    const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: jobs };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getActiveJobs = async () => {
  try {
    const q = query(collection(db, 'jobs'), where('status', '==', 'active'));
    const snapshot = await getDocs(q);
    const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: jobs };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCompanyJobs = async (companyId) => {
  try {
    const q = query(collection(db, 'jobs'), where('companyId', '==', companyId));
    const snapshot = await getDocs(q);
    const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: jobs };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateJob = async (jobId, jobData) => {
  try {
    await updateDoc(doc(db, 'jobs', jobId), {
      ...jobData,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteJob = async (jobId) => {
  try {
    await deleteDoc(doc(db, 'jobs', jobId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Job Application Management
export const applyForJob = async (applicationData) => {
  try {
    const docRef = await addDoc(collection(db, 'jobApplications'), {
      ...applicationData,
      status: 'pending',
      appliedAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getStudentJobApplications = async (studentId) => {
  try {
    const q = query(collection(db, 'jobApplications'), where('studentId', '==', studentId));
    const snapshot = await getDocs(q);
    const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: applications };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getJobApplications = async (jobId) => {
  try {
    const q = query(collection(db, 'jobApplications'), where('jobId', '==', jobId));
    const snapshot = await getDocs(q);
    const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: applications };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const checkExistingJobApplication = async (studentId, jobId) => {
  try {
    const q = query(
      collection(db, 'jobApplications'),
      where('studentId', '==', studentId),
      where('jobId', '==', jobId)
    );
    const snapshot = await getDocs(q);
    return { success: true, exists: !snapshot.empty };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
