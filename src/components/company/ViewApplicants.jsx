import React, { useState, useEffect } from 'react';
import { collection, getDocs, updateDoc, doc, query, where } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { toast } from 'sonner@2.0.3';
import { Users, Mail, Phone, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function ViewApplicants() {
    const [applicants, setApplicants] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const userId = auth.currentUser?.uid;
            if (!userId) return;

            // Fetch company jobs
            const jobsQuery = query(
                collection(db, 'jobs'),
                where('companyId', '==', userId)
            );
            const jobsSnapshot = await getDocs(jobsQuery);
            const jobsList = jobsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setJobs(jobsList);

            // Fetch applicants for these jobs
            const jobIds = jobsList.map(job => job.id);
            if (jobIds.length > 0) {
                const applicantsSnapshot = await getDocs(collection(db, 'jobApplications'));
                const allApplicants = applicantsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

                const companyApplicants = allApplicants.filter(app => jobIds.includes(app.jobId));

                // Fetch user details for each applicant
                const applicantsWithDetails = await Promise.all(
                    companyApplicants.map(async (app) => {
                        const userDoc = await getDocs(query(collection(db, 'users'), where('__name__', '==', app.studentId)));
                        const userData = userDoc.docs[0]?.data() || {};
                        const job = jobsList.find(j => j.id === app.jobId);
                        return {
                            ...app,
                            studentName: userData.name || 'Unknown',
                            studentEmail: userData.email || '',
                            studentPhone: userData.phone || '',
                            jobTitle: job?.title || 'Unknown Job'
                        };
                    })
                );

                setApplicants(applicantsWithDetails);
            }
        } catch (error) {
            console.error('Error fetching applicants:', error);
            toast.error('Failed to load applicants');
        } finally {
            setLoading(false);
        }
    };

    const updateApplicationStatus = async (applicantId, newStatus) => {
        try {
            await updateDoc(doc(db, 'jobApplications', applicantId), {
                status: newStatus,
                updatedAt: new Date().toISOString()
            });
            toast.success(`Application ${newStatus}`);
            fetchData();
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    const filteredApplicants = selectedJob === 'all'
        ? applicants
        : applicants.filter(app => app.jobId === selectedJob);

    const getStatusColor = (status) => {
        switch (status) {
            case 'accepted':
            case 'hired':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            case 'interview':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-yellow-100 text-yellow-800';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl text-gray-900 mb-2">View Applicants</h2>
                    <p className="text-gray-600">Review and manage job applications</p>
                </div>
            </div>

            {jobs.length > 0 && (
                <div className="flex gap-4 items-center">
                    <label className="text-sm text-gray-700">Filter by Job:</label>
                    <select
                        className="border rounded-md px-4 py-2"
                        value={selectedJob}
                        onChange={(e) => setSelectedJob(e.target.value)}
                    >
                        <option value="all">All Jobs</option>
                        {jobs.map(job => (
                            <option key={job.id} value={job.id}>{job.title}</option>
                        ))}
                    </select>
                </div>
            )}

            <div className="grid grid-cols-1 gap-4">
                {filteredApplicants.length === 0 ? (
                    <Card className="p-12 text-center">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl text-gray-900 mb-2">No Applicants Yet</h3>
                        <p className="text-gray-600">
                            {jobs.length === 0
                                ? 'Post a job to start receiving applications'
                                : 'Applications will appear here once candidates apply'}
                        </p>
                    </Card>
                ) : (
                    filteredApplicants.map((applicant) => (
                        <Card key={applicant.id} className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl text-gray-900">{applicant.studentName}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(applicant.status)}`}>
                                            {applicant.status || 'pending'}
                                        </span>
                                    </div>
                                    <p className="text-purple-600 mb-3">Applied for: {applicant.jobTitle}</p>
                                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                                        {applicant.studentEmail && (
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4" />
                                                {applicant.studentEmail}
                                            </div>
                                        )}
                                        {applicant.studentPhone && (
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-4 h-4" />
                                                {applicant.studentPhone}
                                            </div>
                                        )}
                                    </div>
                                    {applicant.coverLetter && (
                                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                            <p className="text-sm text-gray-600 mb-1">Cover Letter:</p>
                                            <p className="text-sm text-gray-800">{applicant.coverLetter}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                {applicant.status !== 'accepted' && applicant.status !== 'hired' && (
                                    <Button
                                        size="sm"
                                        onClick={() => updateApplicationStatus(applicant.id, 'accepted')}
                                        className="bg-green-600 hover:bg-green-700"
                                    >
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Accept
                                    </Button>
                                )}
                                {applicant.status !== 'interview' && applicant.status !== 'hired' && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateApplicationStatus(applicant.id, 'interview')}
                                    >
                                        <Clock className="w-4 h-4 mr-2" />
                                        Schedule Interview
                                    </Button>
                                )}
                                {applicant.status !== 'rejected' && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => updateApplicationStatus(applicant.id, 'rejected')}
                                        className="text-red-600 hover:bg-red-50"
                                    >
                                        <XCircle className="w-4 h-4 mr-2" />
                                        Reject
                                    </Button>
                                )}
                                {applicant.resumeUrl && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => window.open(applicant.resumeUrl, '_blank')}
                                    >
                                        <FileText className="w-4 h-4 mr-2" />
                                        View Resume
                                    </Button>
                                )}
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
