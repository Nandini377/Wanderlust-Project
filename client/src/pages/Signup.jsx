import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Eye, EyeOff, Lock, Mail, User, Phone, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const { error: toastError } = useToast();
  const navigate = useNavigate();

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    return score;
  };

  const strength = getPasswordStrength();
  const strengthLabels = ['Too weak', 'Weak', 'Good', 'Strong'];
  const strengthColors = ['bg-gray-200', 'bg-rose-500', 'bg-amber-500', 'bg-emerald-500'];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreed) {
      toastError('Please accept the Terms & Conditions');
      return;
    }

    if (password !== confirmPassword) {
      toastError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toastError('Password must be at least 6 characters long');
      return;
    }

    try {
      setLoading(true);
      await signup(name, email, password, phone);
      navigate('/');
    } catch (err) {
      // Error handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl w-full bg-white rounded-container overflow-hidden border border-borderLight shadow-elevated grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Luxury Image */}
        <div className="relative hidden lg:flex flex-col justify-between p-10 text-white bg-gray-900 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-overlay scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/60 to-transparent" />

          <div className="relative z-10 flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-tight font-serif italic text-brand-gold">
              Wanderlust
            </span>
            <span className="text-brand-gold font-serif italic font-bold">✈</span>
          </div>

          <div className="relative z-10 space-y-2">
            <p className="text-xl font-bold leading-snug text-[#FDFBF7]">
              "Create an account to unlock verified member rates and personalized stays."
            </p>
            <p className="text-xs text-brand-gold font-serif italic uppercase tracking-widest">
              Explore • Stay • Experience
            </p>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-black text-content-primary">Join WanderLust</h2>
            <p className="text-xs text-content-secondary">
              Create your account to start booking luxury hotels and discovering top destinations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-content-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. Nandini Sharma"
                  className="w-full bg-surface text-sm font-semibold pl-9 pr-3 py-2 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-content-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@example.com"
                  className="w-full bg-surface text-sm font-semibold pl-9 pr-3 py-2 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-content-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-surface text-sm font-semibold pl-9 pr-3 py-2 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-content-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  className="w-full bg-surface text-sm font-semibold pl-9 pr-10 py-2 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-content-muted hover:text-content-primary"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indicator */}
              {password && (
                <div className="mt-1.5 space-y-1">
                  <div className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1 rounded-full ${
                          strength >= step ? strengthColors[strength - 1] : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-content-muted font-bold block">
                    Strength: {strengthLabels[strength - 1] || 'Too weak'}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-content-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Re-enter password"
                  className="w-full bg-surface text-sm font-semibold pl-9 pr-3 py-2 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-center space-x-2 text-xs text-content-secondary cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 text-stone-900 rounded focus:ring-stone-900 accent-stone-900"
              />
              <span>
                I agree to the{' '}
                <Link to="/contact" className="text-stone-900 font-bold hover:underline hover:text-brand-gold">
                  Terms & Conditions
                </Link>{' '}
                and Privacy Policy
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center justify-center space-x-2 border border-stone-800"
            >
              <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4 text-brand-gold" />
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-content-secondary border-t border-borderLight">
            <span>Already have an account? </span>
            <Link to="/login" className="font-bold text-stone-900 hover:underline hover:text-brand-gold">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
