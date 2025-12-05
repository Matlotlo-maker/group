import React, { useState, useEffect } from 'react';
import { auth, db } from '../../config/firebase';
import { getUserData } from '../../services/authService';
import { doc, updateDoc } from 'firebase/firestore';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Building2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function InstituteProfile() {
  const [formData, setFormData] = useState({
    instituteName: '',
    phone: '',
    address: '',
    website: '',
    registrationNumber: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const result = await getUserData(userId);
      if (result.success) {
        setFormData({
          instituteName: result.data.instituteName || '',
          phone: result.data.phone || '',
          address: result.data.address || '',
          website: result.data.website || '',
          registrationNumber: result.data.registrationNumber || ''
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const userId = auth.currentUser?.uid;
      await updateDoc(doc(db, 'users', userId), {
        ...formData,
        updatedAt: new Date().toISOString()
      });

      toast.success('Profile updated successfully!');
      fetchData();
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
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
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Institution Profile</h2>
        <p className="text-gray-600">Manage your institution information</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Building2 className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg text-gray-900">{formData.instituteName}</h3>
              <p className="text-gray-600">Higher Learning Institution</p>
            </div>
          </div>

          <div>
            <Label htmlFor="instituteName">Institution Name</Label>
            <Input
              id="instituteName"
              value={formData.instituteName}
              onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="registrationNumber">Registration Number</Label>
            <Input
              id="registrationNumber"
              value={formData.registrationNumber}
              onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="website">Website (Optional)</Label>
            <Input
              id="website"
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button type="button" variant="outline" onClick={fetchData}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
