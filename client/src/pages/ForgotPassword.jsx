import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { success, error: toastError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post('/auth/forgot-password', { email });
      setSent(true);
      success('Password reset link sent to your email.');
    } catch (err) {
      toastError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full bg-white rounded-card p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
        <div className="space-y-1.5 text-center">
          <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-3">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-content-primary">Forgot Password?</h2>
          <p className="text-xs text-content-secondary">
            Enter the email associated with your WanderLust account and we'll send a link to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-2 animate-fadeIn">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h4 className="text-sm font-bold text-emerald-900">Check Your Inbox</h4>
            <p className="text-xs text-emerald-800">
              We've dispatched password reset instructions to <span className="font-bold">{email}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-btn shadow-sm transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Sending...' : 'Send Reset Link'}</span>
            </button>
          </form>
        )}

        <div className="pt-2 text-center border-t border-borderLight">
          <Link
            to="/login"
            className="inline-flex items-center text-xs font-bold text-brand-600 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>Back to Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
