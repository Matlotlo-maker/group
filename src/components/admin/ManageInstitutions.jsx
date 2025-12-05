import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search, Check, X, Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

export default function ManageInstitutions() {
  const [institutions, setInstitutions] = useState([]);
  const [filteredInstitutions, setFilteredInstitutions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedInstitute, setSelectedInstitute] = useState(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  useEffect(() => {
    fetchInstitutions();
  }, []);

  useEffect(() => {
    const filtered = institutions.filter(inst =>
      inst.instituteName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInstitutions(filtered);
  }, [searchTerm, institutions]);

  const fetchInstitutions = async () => {
    try {
      const q = query(collection(db, 'users'), where('role', '==', 'institute'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setInstitutions(data);
      setFilteredInstitutions(data);
    } catch (error) {
      console.error('Error fetching institutions:', error);
      toast.error('Failed to load institutions');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await updateDoc(doc(db, 'users', id), { status: 'active' });
      toast.success('Institution approved successfully');
      fetchInstitutions();
    } catch (error) {
      console.error('Error approving institution:', error);
      toast.error('Failed to approve institution');
    }
  };

  const handleReject = async (id) => {
    try {
      await updateDoc(doc(db, 'users', id), { status: 'rejected' });
      toast.success('Institution rejected');
      fetchInstitutions();
    } catch (error) {
      console.error('Error rejecting institution:', error);
      toast.error('Failed to reject institution');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this institution?')) return;
    
    try {
      await deleteDoc(doc(db, 'users', id));
      toast.success('Institution deleted successfully');
      fetchInstitutions();
    } catch (error) {
      console.error('Error deleting institution:', error);
      toast.error('Failed to delete institution');
    }
  };

  const viewDetails = (institute) => {
    setSelectedInstitute(institute);
    setShowDetailsDialog(true);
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
        <h2 className="text-2xl text-gray-900 mb-2">Manage Institutions</h2>
        <p className="text-gray-600">Approve, manage, and monitor institutions</p>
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

        <div className="space-y-4">
          {filteredInstitutions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No institutions found
            </div>
          ) : (
            filteredInstitutions.map((institute) => (
              <div
                key={institute.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg text-gray-900">{institute.instituteName}</h3>
                      <Badge
                        variant={
                          institute.status === 'active'
                            ? 'default'
                            : institute.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {institute.status || 'pending'}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Email: {institute.email}</p>
                      <p>Phone: {institute.phone}</p>
                      <p>Registration #: {institute.registrationNumber}</p>
                      <p>Address: {institute.address}</p>
                      {institute.website && <p>Website: {institute.website}</p>}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => viewDetails(institute)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    {institute.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => handleApprove(institute.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(institute.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(institute.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Institution Details</DialogTitle>
            <DialogDescription>
              Complete information about the institution
            </DialogDescription>
          </DialogHeader>
          {selectedInstitute && (
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Institution Name</p>
                <p className="text-gray-900">{selectedInstitute.instituteName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-gray-900">{selectedInstitute.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="text-gray-900">{selectedInstitute.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Registration Number</p>
                <p className="text-gray-900">{selectedInstitute.registrationNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="text-gray-900">{selectedInstitute.address}</p>
              </div>
              {selectedInstitute.website && (
                <div>
                  <p className="text-sm text-gray-600">Website</p>
                  <p className="text-gray-900">{selectedInstitute.website}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge
                  variant={
                    selectedInstitute.status === 'active'
                      ? 'default'
                      : selectedInstitute.status === 'pending'
                      ? 'secondary'
                      : 'destructive'
                  }
                >
                  {selectedInstitute.status || 'pending'}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600">Registered On</p>
                <p className="text-gray-900">
                  {new Date(selectedInstitute.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
