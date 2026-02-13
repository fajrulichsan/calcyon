'use client';

import React, { useState } from 'react';
import { Eye, EyeOff, User, Lock, Bot, Calculator, Mail, CheckCircle, BookOpen, AlertCircle } from 'lucide-react';
import { userService } from '../../lib/supabase';
import Copyright from '../chatbot/component/Copyright';

// Define TypeScript interfaces
interface FormData {
  fullName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  username?: string;
  password?: string;
  confirmPassword?: string;
}

const CalcyonSignUp = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (error) setError('');
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    
    // Full name validation
    if (!formData.fullName.trim()) {
      errors.fullName = 'Nama lengkap wajib diisi';
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Nama lengkap minimal 2 karakter';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      errors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Format email tidak valid';
    }
    
    // Username validation
    if (!formData.username.trim()) {
      errors.username = 'Username wajib diisi';
    } else if (formData.username.trim().length < 3) {
      errors.username = 'Username minimal 3 karakter';
    }
    
    // Password validation
    if (!formData.password) {
      errors.password = 'Password wajib diisi';
    } else if (formData.password.length < 6) {
      errors.password = 'Password minimal 6 karakter';
    }
    
    // Confirm password validation
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Konfirmasi password wajib diisi';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Password tidak cocok';
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignUp = async (): Promise<void> => {
    if (!validateForm()) {
      setError('Harap perbaiki kesalahan pada form');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      // Check if email already exists
      const emailCheck = await userService.checkEmailExists(formData.email);
      if (emailCheck.error) {
        setError('Terjadi kesalahan saat memeriksa email');
        setIsLoading(false);
        return;
      }
      if (emailCheck.exists) {
        setError('Email sudah terdaftar');
        setFieldErrors(prev => ({ ...prev, email: 'Email sudah terdaftar' }));
        setIsLoading(false);
        return;
      }

      // Check if username already exists
      const usernameCheck = await userService.checkUsernameExists(formData.username);
      if (usernameCheck.error) {
        setError('Terjadi kesalahan saat memeriksa username');
        setIsLoading(false);
        return;
      }
      if (usernameCheck.exists) {
        setError('Username sudah digunakan');
        setFieldErrors(prev => ({ ...prev, username: 'Username sudah digunakan' }));
        setIsLoading(false);
        return;
      }

      // Create user
      const { data, error: createError } = await userService.createUser({
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        username: formData.username.trim(),
        password: formData.password // Note: In production, this should be hashed on the backend
      });

      if (createError) {
        setError(createError);
      } else {
        setSuccess('Akun berhasil dibuat! Mengalihkan ke halaman login...');
        
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          username: '',
          password: '',
          confirmPassword: '',
        });

        // Redirect to login page
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
      console.error('Sign up error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const passwordsMatch: boolean = Boolean(formData.password && formData.confirmPassword && formData.password === formData.confirmPassword);

  return (
    <div>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-16 h-16 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 bg-cyan-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-indigo-500 rounded-full animate-pulse delay-2000"></div>
      </div>

      {/* Sign Up Container */}
      <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-6">
          <div className="relative mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl mx-auto flex items-center justify-center shadow-lg">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg animate-bounce delay-500">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">
            Join{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Calcyon
            </span>
          </h1>
          <p className="text-gray-500 text-sm">Start your calculus journey</p>
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
            <AlertCircle className="w-4 h-4 mr-2" />
            <span className="text-sm">{error}</span>
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
            <CheckCircle className="w-4 h-4 mr-2" />
            <span className="text-sm">{success}</span>
          </div>
        )}

        {/* Sign Up Form */}
        <div className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Nama Lengkap"
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                fieldErrors.fullName ? 'border-red-400' : 'border-gray-200'
              }`}
              required
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Alamat Email"
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                fieldErrors.email ? 'border-red-400' : 'border-gray-200'
              }`}
              required
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
            )}
          </div>

          {/* Username */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Username"
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                fieldErrors.username ? 'border-red-400' : 'border-gray-200'
              }`}
              required
            />
            {fieldErrors.username && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.username}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Password"
              className={`w-full pl-10 pr-10 py-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                fieldErrors.password ? 'border-red-400' : 'border-gray-200'
              }`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              )}
            </button>
            {fieldErrors.password && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Konfirmasi Password"
              className={`w-full pl-10 pr-10 py-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm ${
                fieldErrors.confirmPassword ? 'border-red-400' : 'border-gray-200'
              }`}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              )}
            </button>
            {fieldErrors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.confirmPassword}</p>
            )}
          </div>

          {/* Password Match Indicator */}
          {formData.confirmPassword && formData.password && (
            <div className="flex items-center space-x-2">
              {passwordsMatch ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-xs text-green-500">Password cocok</span>
                </>
              ) : (
                <>
                  <div className="h-4 w-4 rounded-full bg-red-500"></div>
                  <span className="text-xs text-red-500">Password tidak cocok</span>
                </>
              )}
            </div>
          )}

          {/* Sign Up Button */}
          <button
            type="button"
            onClick={handleSignUp}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-2.5 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Membuat Akun...
              </div>
            ) : (
              'Buat Akun'
            )}
          </button>
        </div>

        {/* Login Link */}
        <div className="text-center mt-4">
          <p className="text-gray-600 text-sm">
            Sudah punya akun?{' '}
            <a href="/" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
              Masuk di sini
            </a>
          </p>
        </div>
      </div>
    </div>
      <Copyright/>
    </div>
  );
};

export default CalcyonSignUp;
