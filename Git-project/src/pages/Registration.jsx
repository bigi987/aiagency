import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import assets from '../assets/assets'
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthorProvider.jsx';

export default function Registration() {
  const [t] = useTranslation();

  const { Login } = useAuth();

  const [theme, setTheme] = React.useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')

  const handleGoogleSuccess = (credentialResponse) => {
    const userData = jwtDecode(credentialResponse.credential);
    console.log('Вошёл пользователь:', userData);

    Login(userData);
    navigate('/');
  };
  
const navigate = useNavigate();

    const [formData, setFormData] = useState({
      email:'',
      username:'',
      createPassword:'',
      confirmPassword:''
      
    }
    )

    const [errors, setErrors] = useState({})
    const [serverError, setServerError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [createPassword, setCreatePassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCreatePassword, setShowCreatePassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);



    const isReached = createPassword.length >= 6; 
    const PasswordMatch = createPassword === confirmPassword;

    const handleSublmit = (e) => {
      (e).preventDefault();

      if(!PasswordMatch){
        setErrors((prev) => ({ ...prev, confermPassword: 'Passwords do not match or is unvalid' }))
      }

      setErrors('');
      console.log('Form submitted:', formData);

    }

    const handleChange = (e) => {
      const { name, value } = e.target

      setFormData((prev) => ({
        ...prev,
        [name]: value
      }))
    

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]:''}))
    }

    if(serverError){
      setServerError('')
    }

  }

  const validate = () => {
    const newErrors = {};
    const trimmedUsername = formData.username.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedUsername) {
      newErrors.username = 'Enter a username';
    } else if (trimmedUsername.length < 3) {
      newErrors.username = 'The username must be at least 3 characters';
    }

    if (!trimmedEmail) {
      newErrors.email = 'Enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.createPassword) {
      newErrors.createPassword = 'Enter a password';
    } else if (formData.createPassword.length < 6) {
      newErrors.createPassword = 'The password must be at least 6 characters';
    }

    if(!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
    } else if (formData.confirmPassword !== formData.createPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3001/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.createPassword,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setServerError(data.message || 'Registration failed on the server');
        return;
      }

      if (data.user) {
        Login(data.user);
      }

      navigate('/');
    } catch (err) {
      setServerError('Could not connect to the server. Check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-14rem)] w-full max-w-7xl items-center justify-center px-6 py-12 sm:px-10 lg:px-16 animate-fade-in-up animate-on-load">
      <div className="w-full max-w-md rounded-[2.5rem] border border-white/80 bg-white/70 p-8 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:p-10 dark:border-white/10 dark:bg-slate-900/60">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {t('auth.registerTitle')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t('auth.registerSubtitle')}
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {t('auth.username')}
            </label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              className="block h-11 w-full rounded-2xl border border-slate-200/90 bg-white/90 px-4 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500"
            />
            {errors.username && (
              <p className="mt-1.5 text-xs font-medium text-red-500 dark:text-red-400">
                {errors.username}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {t('auth.email')}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="block h-11 w-full rounded-2xl border border-slate-200/90 bg-white/90 px-4 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-500 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
               {t('auth.password')}
            </label>
            <div className="relative">
              <input
                type={showCreatePassword ? 'text' : 'password'}
                id="createPassword"
                name="createPassword"
                placeholder="Password must be at least 6 characters"
                value={formData.createPassword}
                onChange={handleChange}
                className="block h-11 w-full rounded-2xl border border-slate-200/90 bg-white/90 px-4 pr-11 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowCreatePassword((prev) => !prev)}
                aria-label={showCreatePassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full p-1.5 transition-all duration-150 hover:bg-slate-200/60 hover:opacity-80 active:scale-90 active:bg-slate-300/60 dark:hover:bg-white/10 dark:active:bg-white/20"
              >
                <img
                  src={assets.search_light}
                  alt="Take a look"
                  className="h-5 w-5 object-contain dark:hidden"
                />
                <img
                  src={assets.search_dark}
                  alt="Take a look"
                  className="hidden h-5 w-5 object-contain dark:block"
                />
              </button>
            </div>
            {errors.createPassword && (
              <p className="mt-1.5 text-xs font-medium text-red-500 dark:text-red-400">
                {errors.createPassword}
              </p>
            )}
          </div>

          {serverError && (
            <p className="rounded-xl border border-red-200 bg-red-50/80 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {serverError}
            </p>
          )}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {t('auth.confirmPassword')}
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="block h-11 w-full rounded-2xl border border-slate-200/90 bg-white/90 px-4 pr-11 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full p-1.5 transition-all duration-150 hover:bg-slate-200/60 hover:opacity-80 active:scale-90 active:bg-slate-300/60 dark:hover:bg-white/10 dark:active:bg-white/20"
              >
                <img
                  src={assets.search_light}
                  alt="Take a look"
                  className="h-5 w-5 object-contain dark:hidden"
                />
                <img
                  src={assets.search_dark}
                  alt="Take a look"
                  className="hidden h-5 w-5 object-contain dark:block"
                />
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1.5 text-xs font-medium text-red-500 dark:text-red-400">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {serverError && (
            <p className="rounded-xl border border-red-200 bg-red-50/80 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {serverError}
            </p>
          )}
          

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/40 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isSubmitting ? 'Registering...' : t('auth.submit')}
          </button>
          
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
           <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => console.log('Ошибка входа через Google')}
            />
          </div>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2.5 text-sm">
          <Link
            to="/login"
            className="font-semibold text-primary transition-colors hover:text-primary-hover dark:text-primary-light"
          >
            Already have an account? Login
          </Link>
          <Link
            to="/"
            className="font-medium text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
