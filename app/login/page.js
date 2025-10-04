'use client'
import React, { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { getApiUrl } from '@/lib/api-config'
import { setAuthTokens } from '@/lib/cookies'

// Button styles from job-search page
const buttonStyles = {
  display: 'inline-flex',
  padding: '2px',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '8px',
  background: 'linear-gradient(180deg, #474FA3 0%, #2A338B 100%)',
  boxShadow: '0 1.5px 1px 0 rgba(255, 255, 255, 0.24) inset, 0 -1.5px 1px 0 rgba(6, 51, 165, 0.37) inset'
}

const primaryButtonStyles = {
  display: 'inline-flex',
  width: '100%',
  padding: '12px 24px',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '8px',
  border: '1px solid rgba(35, 112, 255, 0.30)',
  background: 'linear-gradient(180deg, #679CFF 0%, #2370FF 100%)',
  boxShadow: '0 2px 4px 0 rgba(77, 145, 225, 0.10), 0 1px 0.3px 0 rgba(255, 255, 255, 0.25) inset, 0 -1px 0.3px 0 rgba(0, 19, 88, 0.25) inset',
  color: '#FFFFFF',
  textAlign: 'center',
  textShadow: '0 0.5px 1.5px rgba(0, 19, 88, 0.30), 0 2px 5px rgba(0, 19, 88, 0.10)',
  fontFamily: 'Inter, sans-serif',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: 600,
  lineHeight: '125%',
  letterSpacing: '-0.32px',
  cursor: 'pointer'
}

const shadowBoxStyle = `
  0 0 6px 0 rgba(0, 0, 0, 0.12),
  0 2px 3px 0 rgba(0, 0, 0, 0.04),
  0 2px 6px 0 rgba(0, 0, 0, 0.04),
  inset 0 -2px 3px 0 rgba(0, 0, 0, 0.08)
`

// Message configurations
const MESSAGES = {
  auth_required: {
    type: 'info',
    text: 'Authentication Required',
    description: 'Please sign in to access this page'
  },
  session_expired: {
    type: 'warning',
    text: 'Session Expired',
    description: 'Your session has expired. Please sign in again'
  },
  logged_out: {
    type: 'success',
    text: 'Logged Out Successfully',
    description: 'You have been logged out of your account'
  },
  unauthorized: {
    type: 'error',
    text: 'Unauthorized Access',
    description: 'You do not have permission to access that page'
  }
}

const LoginForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState(null)

  // Check for redirect message
  useEffect(() => {
    const message = searchParams.get('message')
    if (message && MESSAGES[message]) {
      setAuthMessage(MESSAGES[message])
    }
  }, [searchParams])

  // Apply Inter font
  useEffect(() => {
    const googleFontsLink = document.createElement('link')
    googleFontsLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
    googleFontsLink.rel = 'stylesheet'
    document.head.appendChild(googleFontsLink)

    const style = document.createElement('style')
    style.innerHTML = `
      * {
        font-family: 'Inter', sans-serif !important;
      }
    `
    document.head.appendChild(style)
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setAuthMessage(null)

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)

    try {
      // Call Next.js API route which will set HTTP-only cookies
      const response = await fetch('/api/v1/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Tokens are now stored in HTTP-only cookies by the API route
        // Only store user data in localStorage for quick access
        if (data.data?.user) {
          localStorage.setItem('user', JSON.stringify(data.data.user))
          localStorage.setItem('userEmail', data.data.user.email)
        }

        localStorage.setItem('isAuthenticated', 'true')

        // Redirect to home page on successful login
        router.push('/')
      } else {
        // Check for email verification error
        if (data.message && (
          data.message.toLowerCase().includes('verify') ||
          data.message.toLowerCase().includes('not verified') ||
          data.message.toLowerCase().includes('verification')
        )) {
          setError('Please verify your email before logging in. Check your inbox for the verification link.')
        } else {
          setError(data.message || 'Invalid email or password')
        }
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FF' }}>
      {/* Header matching job-search page */}
      <div className="relative py-20 px-8 overflow-hidden flex items-center justify-center" style={{
        background: '#000E41',
        minHeight: '350px',
        boxShadow: '0 4px 20px 0 #2370FF66',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px'
      }}>
        {/* Gradient blur effects */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '30%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(147, 197, 253, 0.6) 0%, rgba(96, 165, 250, 0.4) 40%, transparent 70%)',
          filter: 'blur(100px)',
          pointerEvents: 'none',
          opacity: '0.8'
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '20%',
          transform: 'translate(50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, rgba(37, 99, 235, 0.4) 40%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
          opacity: '0.8'
        }} />

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <h1 className="text-white font-bold mb-4" style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)', fontSize: '48px', lineHeight: '1.2' }}>
            Welcome Back!
          </h1>
          <p className="text-white text-xl" style={{ opacity: 0.9 }}>
            Sign in to continue your career journey
          </p>
        </div>
      </div>

      {/* Login Form */}
      <div className="max-w-md mx-auto px-8 py-12">
        <div
          className="rounded-lg shadow-sm"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #F1F3F7',
            boxShadow: shadowBoxStyle,
            padding: '40px'
          }}
        >
          <h2 className="text-2xl font-bold mb-2 text-center" style={{ color: '#002A79' }}>
            Sign In
          </h2>
          <p className="text-sm mb-6 text-center" style={{ color: '#6D7586' }}>
            Enter your credentials to access your account
          </p>

          {/* Authentication Message */}
          {authMessage && (
            <div
              className="mb-4 p-4 rounded-lg border"
              style={{
                backgroundColor: authMessage.type === 'error' ? '#FEE2E2' :
                               authMessage.type === 'warning' ? '#FEF3C7' :
                               authMessage.type === 'success' ? '#D1FAE5' : '#DBEAFE',
                borderColor: authMessage.type === 'error' ? '#FCA5A5' :
                            authMessage.type === 'warning' ? '#FCD34D' :
                            authMessage.type === 'success' ? '#6EE7B7' : '#93C5FD'
              }}
            >
              <p className="text-sm font-semibold mb-1" style={{
                color: authMessage.type === 'error' ? '#DC2626' :
                       authMessage.type === 'warning' ? '#D97706' :
                       authMessage.type === 'success' ? '#059669' : '#2563EB'
              }}>
                {authMessage.text}
              </p>
              <p className="text-xs" style={{
                color: authMessage.type === 'error' ? '#991B1B' :
                       authMessage.type === 'warning' ? '#92400E' :
                       authMessage.type === 'success' ? '#065F46' : '#1E40AF'
              }}>
                {authMessage.description}
              </p>
            </div>
          )}

          <form onSubmit={handleLogin}>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg text-sm"
                style={{
                  border: '1px solid #F1F3F7',
                  backgroundColor: '#F8F9FF',
                  color: '#353E5C',
                  outline: 'none'
                }}
              />
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-lg text-sm"
                style={{
                  border: '1px solid #F1F3F7',
                  backgroundColor: '#F8F9FF',
                  color: '#353E5C',
                  outline: 'none'
                }}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: '#FEE2E2', border: '1px solid #FCA5A5' }}>
                <p className="text-sm" style={{ color: '#DC2626' }}>{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                ...primaryButtonStyles,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              className="transition-all hover:opacity-90 mb-4"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            {/* Forgot Password */}
            <div className="text-center mb-4">
              <Link href="/forgot-password" className="text-sm font-medium hover:opacity-80 transition-all" style={{ color: '#2370FF' }}>
                Forgot Password?
              </Link>
            </div>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1" style={{ height: '1px', backgroundColor: '#F1F3F7' }}></div>
              <span className="px-4 text-sm" style={{ color: '#6D7586' }}>or</span>
              <div className="flex-1" style={{ height: '1px', backgroundColor: '#F1F3F7' }}></div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm" style={{ color: '#6D7586' }}>
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="font-semibold hover:opacity-80 transition-all" style={{ color: '#2370FF' }}>
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

const LoginPage = () => {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid #E5E7EB',
            borderTopColor: '#2370FF',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <style jsx>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
          <p style={{ color: '#6B7280', fontSize: '14px' }}>Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}

export default LoginPage
