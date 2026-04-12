"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, Loader2, AlertCircle, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setErrorMessage('Invalid or missing password reset link. Please request a new one.');
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setStatus('error');
      setErrorMessage("Passwords don't match.");
      return;
    }
    if (password.length < 8) {
      setStatus('error');
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to reset password. The link might have expired.');
      }

      setStatus('success');
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <div className="text-center mb-10">
        <h1 className="font-kit text-4xl font-bold text-brand-dark mb-2 tracking-tight">Create New Password</h1>
        <p className="text-gray-500 font-sans">Your new password must be different from previous used passwords.</p>
      </div>

      {status === 'success' ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 bg-brand-dark rounded-2xl text-center text-brand-light"
        >
          <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={24} className="text-green-400" />
          </div>
          <h3 className="font-bold text-xl mb-2">Password Reset</h3>
          <p className="text-gray-300 font-sans text-sm mb-6">
            Your password has been successfully reset. You can now use your new password to log in.
          </p>
          <Loader2 className="animate-spin mx-auto text-brand-accent mb-2" size={24} />
          <p className="text-xs text-gray-400">Redirecting to login...</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {status === 'error' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3 text-red-600"
            >
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-medium block">{errorMessage}</span>
                {!token && (
                  <Link href="/forgot-password" className="text-xs underline mt-1 block">Request a new link</Link>
                )}
              </div>
            </motion.div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-dark ml-1 block">New Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </span>
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={!token}
                  className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark rounded-xl outline-none transition-all disabled:opacity-50"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-dark ml-1 block">Confirm Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </span>
                <input 
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={!token}
                  className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark rounded-xl outline-none transition-all disabled:opacity-50"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading' || !token}
            className="w-full bg-brand-dark text-brand-light font-bold py-4 rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? <Loader2 className="animate-spin" size={20} /> : 'Reset Password'}
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center p-4 selection:bg-brand-dark selection:text-brand-light">
      <Suspense fallback={<Loader2 className="animate-spin text-brand-dark" size={32} />}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
