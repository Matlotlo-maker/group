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

export default function ManageCompanies() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  useEffect(() => {
    const filtered = companies.filter(company =>
      company.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCompanies(filtered);
  }, [searchTerm, companies]);

  const fetchCompanies = async () => {
    try {
      const q = query(collection(db, 'users'), where('role', '==', 'company'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCompanies(data);
      setFilteredCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
      toast.error('Failed to load companies');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await updateDoc(doc(db, 'users', id), { status: 'active' });
      toast.success('Company approved successfully');
      fetchCompanies();
    } catch (error) {
      console.error('Error approving company:', error);
      toast.error('Failed to approve company');
    }
  };

  const handleSuspend = async (id) => {
    try {
      await updateDoc(doc(db, 'users', id), { status: 'suspended' });
      toast.success('Company suspended');
      fetchCompanies();
    } catch (error) {
      console.error('Error suspending company:', error);
      toast.error('Failed to suspend company');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this company?')) return;
    
    try {
      await deleteDoc(doc(db, 'users', id));
      toast.success('Company deleted successfully');
      fetchCompanies();
    } catch (error) {
      console.error('Error deleting company:', error);
      toast.error('Failed to delete company');
    }
  };

  const viewDetails = (company) => {
    setSelectedCompany(company);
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
        <h2 className="text-2xl text-gray-900 mb-2">Manage Companies</h2>
        <p className="text-gray-600">Approve, suspend, and monitor partner companies</p>
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredCompanies.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No companies found
            </div>
          ) : (
            filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg text-gray-900">{company.companyName}</h3>
                      <Badge
                        variant={
                          company.status === 'active'
                            ? 'default'
                            : company.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {company.status || 'pending'}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Industry: {company.industry}</p>
                      <p>Email: {company.email}</p>
                      <p>Phone: {company.phone}</p>
                      <p>Registration #: {company.registrationNumber}</p>
                      <p>Address: {company.address}</p>
                      {company.website && <p>Website: {company.website}</p>}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => viewDetails(company)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    {company.status === 'pending' && (
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleApprove(company.id)}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                    {company.status === 'active' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleSuspend(company.id)}
                      >
                        Suspend
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(company.id)}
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
            <DialogTitle>Company Details</DialogTitle>
            <DialogDescription>
              Complete information about the company
            </DialogDescription>
          </DialogHeader>
          {selectedCompany && (
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Company Name</p>
                <p className="text-gray-900">{selectedCompany.companyName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Industry</p>
                <p className="text-gray-900">{selectedCompany.industry}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-gray-900">{selectedCompany.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="text-gray-900">{selectedCompany.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Registration Number</p>
                <p className="text-gray-900">{selectedCompany.registrationNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="text-gray-900">{selectedCompany.address}</p>
              </div>
              {selectedCompany.website && (
                <div>
                  <p className="text-sm text-gray-600">Website</p>
                  <p className="text-gray-900">{selectedCompany.website}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge
                  variant={
                    selectedCompany.status === 'active'
                      ? 'default'
                      : selectedCompany.status === 'pending'
                      ? 'secondary'
                      : 'destructive'
                  }
                >
                  {selectedCompany.status || 'pending'}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600">Registered On</p>
                <p className="text-gray-900">
                  {new Date(selectedCompany.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
