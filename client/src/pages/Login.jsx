import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield, User, Sparkles } from 'lucide-react'; //icons 
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); //to track login process

  const { login, demoLogin, isAuthenticated } = useAuth(); //login status
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  // If already authenticated, redirect immediately
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault(); //stop reloading
    setError('');

    if (!email.trim() || !password) { //check it's not empty
      setError('Please enter both your email and password.');
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password); //call login function
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false); //both cases mein loading false krta h
    }
  };

  const handleQuickDemo = async (type) => {
    setError('');
    try {
      setLoading(true);
      await demoLogin(type);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Demo login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-4 sm:p-6 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-borderLight shadow-elevated space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center space-x-1.5 group mb-2">
            <span className="text-3xl font-extrabold tracking-tight font-serif italic text-brand-gold">
              Wanderlust
            </span>
            <span className="text-brand-gold font-serif italic font-bold text-xl">✈</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
            Welcome Back
          </h1>
          <p className="text-xs sm:text-sm text-content-secondary">
            Sign in to access your bookings, saved stays, and profile.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-dangerRed text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-content-secondary uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-content-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-surface text-content-primary pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-borderLight focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold-light transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-content-secondary uppercase tracking-wider">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-content-secondary hover:text-stone-900 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-content-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-surface text-content-primary pl-10 pr-10 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-borderLight focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold-light transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-content-muted hover:text-content-primary"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 active:scale-[0.99] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 border border-stone-800 disabled:opacity-50"
          >
            <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4 text-brand-gold" />
          </button>
        </form>

        {/* Quick 1-Click Demo Login */}
        <div className="pt-2 border-t border-borderLight space-y-2.5">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-content-muted">
              Or Try Demo Login
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleQuickDemo('user')}
              disabled={loading}
              className="py-2.5 px-3 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-800 flex items-center justify-center space-x-1.5 transition-colors"
            >
              <User className="w-3.5 h-3.5 text-brand-gold" />
              <span>Demo Traveler</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('admin')}
              disabled={loading}
              className="py-2.5 px-3 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-800 flex items-center justify-center space-x-1.5 transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-brand-gold" />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>

        {/* Sign Up Redirect */}
        <div className="text-center pt-2">
          <p className="text-xs text-content-secondary">
            Don't have an account yet?{' '}
            <Link to="/signup" className="font-bold text-stone-900 hover:text-brand-gold underline transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;











