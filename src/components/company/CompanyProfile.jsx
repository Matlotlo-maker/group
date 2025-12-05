import React, { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from 'sonner@2.0.3';
import { Building2, Mail, Globe, MapPin, Users, Save } from 'lucide-react';

export default function CompanyProfile() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        description: '',
        industry: '',
        website: '',
        location: '',
        size: '',
        phone: ''
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const userId = auth.currentUser?.uid;
            if (!userId) return;

            const userDoc = await getDoc(doc(db, 'users', userId));
            if (userDoc.exists()) {
                const data = userDoc.data();
                setProfile({
                    name: data.name || '',
                    email: data.email || '',
                    description: data.description || '',
                    industry: data.industry || '',
                    website: data.website || '',
                    location: data.location || '',
                    size: data.size || '',
                    phone: data.phone || ''
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            toast.error('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const userId = auth.currentUser?.uid;
            if (!userId) {
                toast.error('You must be logged in');
                return;
            }

            await updateDoc(doc(db, 'users', userId), {
                ...profile,
                updatedAt: new Date().toISOString()
            });

            toast.success('Profile updated successfully');
        } catch (error) {
            console.error('Error updating profile:', error);
            toast.error('Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (field, value) => {
        setProfile(prev => ({ ...prev, [field]: value }));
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
            <div>
                <h2 className="text-2xl text-gray-900 mb-2">Company Profile</h2>
                <p className="text-gray-600">Manage your company information</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Profile Card */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="p-6">
                            <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                                <Building2 className="w-5 h-5" />
                                Company Information
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <Label htmlFor="name">Company Name</Label>
                                    <Input
                                        id="name"
                                        value={profile.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="description">Description</Label>
                                    <textarea
                                        id="description"
                                        className="w-full min-h-[120px] border rounded-md p-2"
                                        value={profile.description}
                                        onChange={(e) => handleChange('description', e.target.value)}
                                        placeholder="Tell candidates about your company..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="industry">Industry</Label>
                                        <Input
                                            id="industry"
                                            value={profile.industry}
                                            onChange={(e) => handleChange('industry', e.target.value)}
                                            placeholder="e.g., Technology, Finance"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="size">Company Size</Label>
                                        <select
                                            id="size"
                                            className="w-full border rounded-md p-2"
                                            value={profile.size}
                                            onChange={(e) => handleChange('size', e.target.value)}
                                        >
                                            <option value="">Select size</option>
                                            <option value="1-10">1-10 employees</option>
                                            <option value="11-50">11-50 employees</option>
                                            <option value="51-200">51-200 employees</option>
                                            <option value="201-500">201-500 employees</option>
                                            <option value="501-1000">501-1000 employees</option>
                                            <option value="1000+">1000+ employees</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                                <Mail className="w-5 h-5" />
                                Contact Information
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={profile.phone}
                                        onChange={(e) => handleChange('phone', e.target.value)}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="website">Website</Label>
                                    <Input
                                        id="website"
                                        type="url"
                                        value={profile.website}
                                        onChange={(e) => handleChange('website', e.target.value)}
                                        placeholder="https://example.com"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={profile.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        placeholder="City, State, Country"
                                    />
                                </div>
                            </div>
                        </Card>

                        <div className="flex gap-3">
                            <Button type="submit" disabled={saving}>
                                <Save className="w-4 h-4 mr-2" />
                                {saving ? 'Saving...' : 'Save Changes'}
                            </Button>
                            <Button type="button" variant="outline" onClick={fetchProfile}>
                                Cancel
                            </Button>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <Card className="p-6">
                            <h3 className="text-lg text-gray-900 mb-4">Profile Preview</h3>
                            <div className="space-y-4">
                                <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <Building2 className="w-10 h-10 text-purple-600" />
                                </div>
                                <div>
                                    <h4 className="text-xl text-gray-900 mb-1">{profile.name || 'Company Name'}</h4>
                                    <p className="text-sm text-gray-600">{profile.industry || 'Industry'}</p>
                                </div>
                                {profile.description && (
                                    <p className="text-sm text-gray-700 line-clamp-3">{profile.description}</p>
                                )}
                                <div className="space-y-2 text-sm text-gray-600">
                                    {profile.location && (
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            {profile.location}
                                        </div>
                                    )}
                                    {profile.website && (
                                        <div className="flex items-center gap-2">
                                            <Globe className="w-4 h-4" />
                                            <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
                                                Website
                                            </a>
                                        </div>
                                    )}
                                    {profile.size && (
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            {profile.size} employees
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6 bg-purple-50 border-purple-200">
                            <h3 className="text-sm text-gray-900 mb-2">💡 Profile Tips</h3>
                            <ul className="text-xs text-gray-600 space-y-2">
                                <li>• Add a detailed description to attract talent</li>
                                <li>• Include your website for credibility</li>
                                <li>• Keep contact information up-to-date</li>
                                <li>• Specify your industry and company size</li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </form>
        </div>
    );
}
