// src/pages/AuthenticationPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { authAPI } from '../services/api';
import '../AI.css';

const AuthenticationPage: React.FC = () => {
  const { setIsAuthenticated, setUser, setActivePage } = useAppContext();
  const navigate = useNavigate();
  // Determine the default mode based on the current path
  const initialMode = window.location.pathname === '/register' ? 'register' : 'login';
  const [authMode, setAuthMode] = useState<'login' | 'register'>(initialMode);
  const [error, setError] = useState('');

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    setActivePage(authMode);
    // Update the path in the browser when switching between tabs
    navigate(`/${authMode}`, { replace: true });
  }, [authMode, setActivePage, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!loginData.email || !loginData.password) {
      setError('Please fill in all fields.');
      return;
    }
    
    try {
      const response = await authAPI.login(loginData.email, loginData.password);
      if (response.success) {
        setIsAuthenticated(true);
        setUser(response.user);
        navigate('/dashboard');
      }
    } catch (error: any) {
      setError(error.message || 'Login failed. Please try again.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    if (!registerData.username || !registerData.email || !registerData.password) {
      setError('Please fill in all required fields.');
      return;
    }
    
    try {
      const response = await authAPI.register(
        registerData.username,
        registerData.email,
        registerData.password
      );
      if (response.success) {
        // After registration, log them in automatically
        const loginResponse = await authAPI.login(registerData.email, registerData.password);
        setIsAuthenticated(true);
        setUser(loginResponse.user);
        navigate('/dashboard');
      }
    } catch (error: any) {
      setError(error.message || 'Registration failed. Please try again.');
    }
  };

  const handleGoogleLogin = () => {
    // Open Google OAuth in popup or redirect
    window.location.href = 'http://localhost:3001/api/auth/google';
  };

  const isLoginMode = authMode === 'login';

  return (
    <div className="auth-container">
      <form className="auth-card-modern" onSubmit={isLoginMode ? handleLogin : handleRegister}>
        <div className="auth-header">
          <h1>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h1>
          <p>{isLoginMode ? 'Sign in to your account' : 'Join us to start your journey!'}</p>
        </div>

        {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

        {!isLoginMode && (
          <div className="input-group">
            <input
              type="text"
              placeholder="Username"
              value={registerData.username}
              onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
              required
            />
          </div>
        )}

        <div className="input-group">
          <input
            type="email"
            placeholder="Email address"
            value={isLoginMode ? loginData.email : registerData.email}
            onChange={(e) => isLoginMode ? setLoginData({ ...loginData, email: e.target.value }) : setRegisterData({ ...registerData, email: e.target.value })}
            required
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={isLoginMode ? loginData.password : registerData.password}
            onChange={(e) => isLoginMode ? setLoginData({ ...loginData, password: e.target.value }) : setRegisterData({ ...registerData, password: e.target.value })}
            required
          />
        </div>

        {!isLoginMode && (
          <div className="input-group">
            <input
              type="password"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              required
            />
          </div>
        )}

        <button type="submit" className="auth-btn-modern">
          {isLoginMode ? 'Sign In' : 'Create Account'}
        </button>

        {/* Google Sign In Button */}
        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button type="button" className="google-login-btn" onClick={handleGoogleLogin}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.8 10.2273C19.8 9.51819 19.7364 8.83637 19.6182 8.18182H10.2V12.05H15.6109C15.3636 13.3 14.6182 14.3591 13.5182 15.0682V17.5773H16.8091C18.6727 15.8364 19.8 13.2727 19.8 10.2273Z" fill="#4285F4"/>
            <path d="M10.2 20C12.9 20 15.1636 19.1045 16.8091 17.5773L13.5182 15.0682C12.6136 15.6682 11.4818 16.0227 10.2 16.0227C7.59545 16.0227 5.38182 14.2636 4.58182 11.9H1.16364V14.4909C2.79545 17.7591 6.21364 20 10.2 20Z" fill="#34A853"/>
            <path d="M4.58182 11.9C4.36364 11.3 4.24091 10.6591 4.24091 10C4.24091 9.34091 4.36364 8.7 4.58182 8.1V5.50909H1.16364C0.490909 6.85909 0.109091 8.38636 0.109091 10C0.109091 11.6136 0.490909 13.1409 1.16364 14.4909L4.58182 11.9Z" fill="#FBBC04"/>
            <path d="M10.2 3.97727C11.6045 3.97727 12.8636 4.48182 13.8545 5.42727L16.7727 2.50909C15.1591 0.981818 12.8955 0 10.2 0C6.21364 0 2.79545 2.24091 1.16364 5.50909L4.58182 8.1C5.38182 5.73636 7.59545 3.97727 10.2 3.97727Z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <p className="switch-link">
          {isLoginMode ? (
            <>
              Don't have an account?{' '}
              <span style={{cursor: 'pointer', color: '#667eea'}} onClick={() => setAuthMode('register')}>
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <span style={{cursor: 'pointer', color: '#667eea'}} onClick={() => setAuthMode('login')}>
                Sign in
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default AuthenticationPage;