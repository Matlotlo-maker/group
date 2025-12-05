import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, Mail, Lock } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { loginUser } from '../../services/authService';
import { toast } from 'sonner@2.0.3';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await loginUser(formData.email, formData.password);

    if (result.success) {
      toast.success('Login successful');
      navigate('/');
    } else {
      toast.error(result.error || 'Failed to login');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border-slate-300 shadow-sm animate-scale-in">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-slate-900 rounded flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h1 className="text-2xl text-slate-900 font-bold">Career Guidance Platform</h1>
              <p className="text-xs text-slate-600 font-medium">Education & Employment Portal</p>
            </div>
          </div>
          <div className="border-l-4 border-emerald-600 pl-4">
            <h2 className="text-xl text-slate-900 font-bold mb-1">Sign In</h2>
            <p className="text-slate-600 text-sm">Access your account</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 animate-slide-up">
          <div>
            <Label htmlFor="email" className="text-slate-700 font-semibold text-sm">Email Address</Label>
            <div className="relative mt-2">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="pl-10 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600 h-11"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password" className="text-slate-700 font-semibold text-sm">Password</Label>
            <div className="relative mt-2">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="pl-10 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600 h-11"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-colors"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200">
          <p className="text-slate-600 text-sm text-center">
            Don't have an account?{' '}
            <Link to="/register" className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline transition-colors">
              Create Account
            </Link>
          </p>

          <Link to="/" className="block text-center mt-4 text-sm text-slate-500 hover:text-slate-700 transition-colors">
            ← Back to home
          </Link>
        </div>
      </Card>
    </div>
  );
}
