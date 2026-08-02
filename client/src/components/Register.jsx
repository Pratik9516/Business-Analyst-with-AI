// client/src/components/Register.jsx

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Lock, Eye, EyeOff, Loader2, BarChart3, 
  ShieldCheck, Users, Globe, Activity, CheckCircle2, XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid company email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

const calculatePasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'None', color: 'bg-slate-200', text: 'text-slate-400' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500', text: 'text-red-500' };
  if (score === 2) return { score, label: 'Medium', color: 'bg-amber-500', text: 'text-amber-500' };
  if (score === 3) return { score, label: 'Strong', color: 'bg-indigo-500', text: 'text-indigo-500' };
  return { score, label: 'Very Strong', color: 'bg-emerald-500', text: 'text-emerald-500' };
};

export default function Register({ onToggleMode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register: signup, googleLogin } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const watchPassword = watch('password', '');
  const watchConfirmPassword = watch('confirmPassword', '');
  const watchName = watch('name', '');
  const watchEmail = watch('email', '');
  
  const strength = calculatePasswordStrength(watchPassword);
  
  const isNameValid = watchName.length >= 2 && !errors.name;
  const isEmailValid = watchEmail.length > 0 && !errors.email && watchEmail.includes('@');
  const isPasswordValid = watchPassword.length >= 8 && strength.score === 4 && !errors.password;
  const isConfirmMatch = watchConfirmPassword.length > 0 && watchPassword === watchConfirmPassword;

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError('');
    try {
      const { name, email, password } = data;
      const response = await signup({ name, email, password });
      if (response.success) {
        setIsSuccess(true);
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err) {
      setApiError(err.response?.data?.error || 'Registration failed. Please check your details and try again.');
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    setApiError('');
    try {
      const response = await googleLogin(credentialResponse.credential);
      if (response.success) {
        setIsSuccess(true);
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err) {
      setApiError(err.response?.data?.error || 'Google Authentication failed.');
      setIsLoading(false);
    }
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
            Business Analyst AI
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
            Build smarter decisions with AI-powered business analytics.
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-6 mb-12"
          >
            {[
              { icon: BarChart3, title: "AI Reports", desc: "Automated insights and forecasting." },
              { icon: ShieldCheck, title: "Secure Workspace", desc: "Enterprise-grade data protection." },
              { icon: Users, title: "Team Collaboration", desc: "Seamless sharing and workflows." }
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
      </motion.div>

      {/* RIGHT COLUMN - REGISTRATION FORM */}
      <div className="w-full lg:w-7/12 xl:w-1/2 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center p-6 sm:p-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[460px] py-8"
          >
            {/* Mobile Logo (hidden on lg) */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Business Analyst AI
              </span>
            </div>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 mb-4 shadow-sm">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Create Account</h2>
              <p className="text-slate-500 text-sm font-medium">Create your administrator account to start using Business Analyst AI.</p>
            </div>

            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 relative">
              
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
                
                {/* Full Name */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    placeholder=" "
                    {...register('name')}
                    className={`block w-full pl-12 pr-10 py-4 bg-white border ${errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none focus:ring-4 peer`}
                  />
                  <label 
                    htmlFor="name"
                    className="absolute text-sm font-medium text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10 peer-focus:text-indigo-600 rounded-md"
                  >
                    Full Name
                  </label>
                  {isNameValid && <CheckCircle2 className="absolute top-1/2 -translate-y-1/2 right-4 w-5 h-5 text-emerald-500" />}
                  {errors.name && (
                    <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 font-medium">{errors.name.message}</p>
                  )}
                </div>

                {/* Email Input */}
                <div className="relative group pt-2">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    placeholder=" "
                    {...register('email')}
                    className={`block w-full pl-12 pr-10 py-4 bg-white border ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none focus:ring-4 peer`}
                  />
                  <label 
                    htmlFor="email"
                    className="absolute text-sm font-medium text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10 peer-focus:text-indigo-600 rounded-md"
                  >
                    Work Email
                  </label>
                  {isEmailValid && <CheckCircle2 className="absolute top-1/2 -translate-y-1/2 right-4 w-5 h-5 text-emerald-500" />}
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
                  {isPasswordValid && !errors.password && (
                    <CheckCircle2 className="absolute top-1/2 -translate-y-1/2 right-12 w-5 h-5 text-emerald-500" />
                  )}
                </div>

                {/* Password Strength Meter */}
                {watchPassword.length > 0 && (
                  <div className="pt-1 pb-2">
                    <div className="flex gap-1 mb-1.5 h-1.5">
                      {[1, 2, 3, 4].map((level) => (
                        <div 
                          key={level} 
                          className={`flex-1 rounded-full transition-colors duration-300 ${strength.score >= level ? strength.color : 'bg-slate-200'}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-medium">
                        Must be 8+ chars with uppercase, lowercase, number, and special char.
                      </span>
                      <span className={`text-[10px] font-bold ${strength.text}`}>
                        {strength.label}
                      </span>
                    </div>
                  </div>
                )}

                {/* Confirm Password Input */}
                <div className="relative group pt-1">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    placeholder=" "
                    {...register('confirmPassword')}
                    className={`block w-full pl-12 pr-12 py-4 bg-white border ${errors.confirmPassword ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none focus:ring-4 peer`}
                  />
                  <label 
                    htmlFor="confirmPassword"
                    className="absolute text-sm font-medium text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10 peer-focus:text-indigo-600 rounded-md"
                  >
                    Confirm Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  
                  {watchConfirmPassword.length > 0 && (
                    <div className="absolute -bottom-5 left-2 flex items-center gap-1">
                      {isConfirmMatch ? (
                        <><CheckCircle2 className="w-3 h-3 text-emerald-500" /><span className="text-[10px] text-emerald-500 font-medium">Passwords match</span></>
                      ) : (
                        <><XCircle className="w-3 h-3 text-red-500" /><span className="text-[10px] text-red-500 font-medium">Passwords do not match</span></>
                      )}
                    </div>
                  )}
                </div>



                {/* Submit Button */}
                <motion.button
                  whileHover={{ y: -2, boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)' }}
                  whileTap={{ y: 1, scale: 0.98 }}
                  type="submit"
                  disabled={isLoading || isSuccess}
                  className="w-full relative h-[52px] mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold transition-all shadow-lg shadow-indigo-200/50 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  {isSuccess ? (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 relative z-10">
                      <CheckCircle2 className="h-5 w-5" /><span>Account Created</span>
                    </motion.div>
                  ) : isLoading ? (
                    <><Loader2 className="h-5 w-5 animate-spin relative z-10" /><span className="relative z-10">Creating Account...</span></>
                  ) : (
                    <span className="relative z-10">Create Account</span>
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
                        onError={() => setApiError('Google sign-up was cancelled or encountered an error.')}
                        theme="outline"
                        size="large"
                        width="100%"
                        text="signup_with"
                        shape="rectangular"
                      />
                    </div>
                  </div>
                </div>

                {/* Trust Section */}
                <div className="mt-6 flex items-center justify-center gap-1.5 text-slate-400">
                  <Lock className="w-3.5 h-3.5" />
                  <p className="text-[10px] font-medium text-center">
                    Your information is encrypted using enterprise-grade security.
                  </p>
                </div>
              </div>

            </div>
            
            <div className="mt-10 text-center">
              <p className="text-sm text-slate-500 font-medium">
                Already have an account?{' '}
                <button
                  onClick={onToggleMode}
                  className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors focus:outline-none relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-indigo-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
                >
                  Sign In
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
