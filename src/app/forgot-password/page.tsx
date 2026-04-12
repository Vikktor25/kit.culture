"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        throw new Error('Failed to send reset link. Please try again.');
      }

      setStatus('success');
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center p-4 selection:bg-brand-dark selection:text-brand-light">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-dark transition-colors mb-8">
          <ArrowLeft size={16} />
          Back to login
        </Link>

        <div className="mb-10">
          <h1 className="font-kit text-4xl font-bold text-brand-dark mb-3 tracking-tight">Reset Password</h1>
          <p className="text-gray-500 font-sans">Enter your email address and we'll send you a link to reset your password.</p>
        </div>

        {status === 'success' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-brand-dark rounded-2xl text-center text-brand-light"
          >
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-xl mb-2">Check your email</h3>
            <p className="text-gray-300 font-sans text-sm">
              We've sent a password reset link to <span className="font-semibold text-white">{email}</span>. 
              The link will expire in 1 hour.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {status === 'error' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3 text-red-600"
              >
                <AlertCircle size={20} className="shrink-0" />
                <span className="text-sm font-medium">{errorMessage}</span>
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-dark ml-1 block">Email</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail size={20} />
                </span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark rounded-xl outline-none transition-all"
                  placeholder="hello@example.com"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="w-full bg-brand-dark text-brand-light font-bold py-4 rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
            >
              {status === 'loading' ? <Loader2 className="animate-spin" size={20} /> : 'Send Reset Link'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
