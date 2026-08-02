// client/src/components/Login.jsx

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, Copy, CheckCircle2, Zap, ShieldCheck, BarChart3, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export default function Login({ onToggleMode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    try {
      const response = await login(data);
      if (response.success) navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.error || 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    setApiError('');
    try {
      const response = await googleLogin(credentialResponse.credential);
      if (response.success) navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.error || 'Google Authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyDemoCreds = () => {
    navigator.clipboard.writeText("admin@example.com\npassword123");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#FAFBFC] font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      
      {/* LEFT COLUMN - BRANDING & MARKETING */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative flex-col justify-between p-12 bg-white border-r border-slate-100"
      >
        {/* Soft abstract background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[70%] h-[60%] rounded-full bg-gradient-to-br from-indigo-50 to-purple-50 blur-3xl opacity-70"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -5, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[40%] -right-[20%] w-[60%] h-[50%] rounded-full bg-gradient-to-tl from-blue-50 to-indigo-50 blur-3xl opacity-60"
          />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Business Analyst
          </span>
        </div>

        {/* Marketing Content */}
        <div className="relative z-10 max-w-lg mt-auto mb-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl xl:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6"
          >
            Smarter analytics for modern teams.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-slate-500 mb-10 leading-relaxed"
          >
            Leverage AI-driven insights to streamline your billing, forecast demand, and scale your operations with unprecedented clarity.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { icon: Zap, title: "Lightning Fast Setup", desc: "Get actionable insights in minutes, not days." },
              { icon: ShieldCheck, title: "Enterprise Grade Security", desc: "Bank-level encryption for all your financial data." },
              { icon: BarChart3, title: "Predictive Intelligence", desc: "AI models that anticipate your business needs." }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          Powered by Advanced AI
        </div>
      </motion.div>

      {/* RIGHT COLUMN - AUTHENTICATION */}
      <div className="w-full lg:w-7/12 xl:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[440px]"
        >
          {/* Mobile Logo (hidden on lg) */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Business Analyst
            </span>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500 text-sm font-medium">Please enter your details to sign in.</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 relative">
            

            {/* Error Message */}
            <AnimatePresence>
              {apiError && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3.5 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-xs font-medium flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {apiError}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              
              {/* Email Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  id="email"
                  placeholder=" "
                  {...register('email')}
                  className={`block w-full pl-12 pr-4 py-4 bg-white border ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none focus:ring-4 peer`}
                />
                <label 
                  htmlFor="email"
                  className="absolute text-sm font-medium text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10 peer-focus:text-indigo-600 rounded-md"
                >
                  Email address
                </label>
                {errors.email && (
                  <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 font-medium">{errors.email.message}</p>
                )}
              </div>

              {/* Password Input */}
              <div className="relative group pt-2">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder=" "
                  {...register('password')}
                  className={`block w-full pl-12 pr-12 py-4 bg-white border ${errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none focus:ring-4 peer`}
                />
                <label 
                  htmlFor="password"
                  className="absolute text-sm font-medium text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10 peer-focus:text-indigo-600 rounded-md"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.password && (
                  <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 font-medium">{errors.password.message}</p>
                )}
              </div>

              {/* Options */}
              <div className="flex items-center justify-between pt-3 pb-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-4 h-4 border border-slate-300 rounded overflow-hidden group-hover:border-indigo-500 transition-colors">
                    <input type="checkbox" className="peer w-full h-full opacity-0 absolute cursor-pointer" />
                    <div className="absolute inset-0 bg-indigo-500 opacity-0 peer-checked:opacity-100 transition-opacity flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 select-none">Remember me</span>
                </label>
                <button type="button" onClick={() => setApiError('Password reset flow not implemented.')} className="text-xs font-bold text-indigo-600 hover:text-indigo-500 transition-colors">
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ y: -2, boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)' }}
                whileTap={{ y: 1, scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full relative h-[52px] mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold transition-all shadow-lg shadow-indigo-200/50 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                {isLoading ? (
                  <><Loader2 className="h-5 w-5 animate-spin relative z-10" /><span className="relative z-10">Authenticating...</span></>
                ) : (
                  <span className="relative z-10">Sign In to Dashboard</span>
                )}
              </motion.button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-[11px] font-bold">
                  <span className="px-3 bg-white text-slate-400 tracking-wider">OR CONTINUE WITH</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {/* Google Native Button */}
                <div className="w-full flex justify-center h-[44px] overflow-hidden rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-white">
                  <div className="scale-y-110 w-full flex items-center justify-center">
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={() => setApiError('Google sign-in was cancelled or encountered an error.')}
                      theme="outline"
                      size="large"
                      width="100%"
                      text="continue_with"
                      shape="rectangular"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          <div className="mt-10 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Don't have an account?{' '}
              <button
                onClick={onToggleMode}
                className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors focus:outline-none relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-indigo-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                Create one now
              </button>
            </p>
          </div>
        </motion.div>

      </div>

    </div>
  );
}
