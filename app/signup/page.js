'use client'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getApiUrl } from '@/lib/api-config'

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

const SignupPage = () => {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    universityDomain: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showVerification, setShowVerification] = useState(false)
  const [countdown, setCountdown] = useState(5)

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

  // Countdown and redirect after verification message
  useEffect(() => {
    if (showVerification && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (showVerification && countdown === 0) {
      // Redirect to login - user needs to verify email first
      router.push(`/login?email=${encodeURIComponent(formData.email)}`)
    }
  }, [showVerification, countdown, router, formData.email])

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    // Password must contain at least one digit and one letter
    if (!/\d/.test(formData.password)) {
      setError('Password must contain at least one digit')
      return
    }

    if (!/[a-zA-Z]/.test(formData.password)) {
      setError('Password must contain at least one letter')
      return
    }

    setLoading(true)

    try {
      // Prepare signup data
      const signupData = {
        email: formData.email,
        password: formData.password,
        full_name: formData.fullName,
      }

      // Add optional fields if provided
      if (formData.phoneNumber) {
        signupData.phone_number = formData.phoneNumber
      }

      if (formData.universityDomain) {
        signupData.university_domain = formData.universityDomain
      }

      const response = await fetch(getApiUrl('/api/v1/auth/signup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData),
      })

      const data = await response.json()

      if (response.ok || response.status === 201) {
        // Signup successful - show verification screen
        setLoading(false)
        setShowVerification(true)
      } else {
        // Handle errors
        if (response.status === 400) {
          if (data.message?.includes('already exists')) {
            setError('An account with this email already exists. Please login instead.')
          } else {
            setError(data.message || 'Invalid input. Please check your details.')
          }
        } else {
          setError(data.message || 'Signup failed. Please try again.')
        }
        setLoading(false)
      }
    } catch (err) {
      console.error('Signup error:', err)
      setError('Unable to connect. Please check your internet connection and try again.')
      setLoading(false)
    }
  }

  if (showVerification) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FF' }}>
        {/* Header */}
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
              Verify Your Email
            </h1>
            <p className="text-white text-xl" style={{ opacity: 0.9 }}>
              We&apos;re verifying your email address...
            </p>
          </div>
        </div>

        {/* Verification Content */}
        <div className="max-w-md mx-auto px-8 py-12">
          <div
            className="rounded-lg shadow-sm text-center"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #F1F3F7',
              boxShadow: shadowBoxStyle,
              padding: '50px 40px'
            }}
          >
            {/* Email Icon */}
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: '#EBF1FF' }}>
                <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
                  <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="#2370FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-3" style={{ color: '#002A79' }}>
              Verification Email Sent!
            </h2>
            <p className="text-sm mb-6" style={{ color: '#6D7586' }}>
              We&apos;ve sent a verification link to<br />
              <span className="font-semibold" style={{ color: '#353E5C' }}>{formData.email}</span>
            </p>

            {/* Email Icon (static) */}
            <div className="mb-6 flex justify-center">
              <div className="text-6xl">📧</div>
            </div>

            <p className="text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
              Please check your inbox and verify your email
            </p>
            <p className="text-xs mb-4" style={{ color: '#6D7586' }}>
              Click the verification link in your email to activate your account
            </p>
            <p className="text-xs" style={{ color: '#6D7586' }}>
              Redirecting to login in {countdown} seconds
            </p>

            {/* Progress bar */}
            <div className="mt-4 w-full rounded-full" style={{ backgroundColor: '#F1F3F7', height: '4px' }}>
              <div
                className="rounded-full transition-all duration-1000"
                style={{
                  backgroundColor: '#2370FF',
                  height: '4px',
                  width: `${((5 - countdown) / 5) * 100}%`
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    )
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
            Join Guidix Today!
          </h1>
          <p className="text-white text-xl" style={{ opacity: 0.9 }}>
            Create your account and start your career journey
          </p>
        </div>
      </div>

      {/* Signup Form */}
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
            Create Account
          </h2>
          <p className="text-sm mb-6 text-center" style={{ color: '#6D7586' }}>
            Fill in your details to get started
          </p>

          <form onSubmit={handleSignup}>
            {/* Full Name Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg text-sm"
                style={{
                  border: '1px solid #F1F3F7',
                  backgroundColor: '#F8F9FF',
                  color: '#353E5C',
                  outline: 'none'
                }}
              />
            </div>

            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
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

            {/* Phone Number Input (Optional) */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Phone Number <span style={{ color: '#6D7586', fontWeight: 400 }}>(Optional)</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 rounded-lg text-sm"
                style={{
                  border: '1px solid #F1F3F7',
                  backgroundColor: '#F8F9FF',
                  color: '#353E5C',
                  outline: 'none'
                }}
              />
            </div>

            {/* University Domain Input (Optional) */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                University Domain <span style={{ color: '#6D7586', fontWeight: 400 }}>(Optional)</span>
              </label>
              <input
                type="text"
                name="universityDomain"
                value={formData.universityDomain}
                onChange={handleInputChange}
                placeholder="e.g., university.edu"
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
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password"
                className="w-full px-4 py-3 rounded-lg text-sm"
                style={{
                  border: '1px solid #F1F3F7',
                  backgroundColor: '#F8F9FF',
                  color: '#353E5C',
                  outline: 'none'
                }}
              />
            </div>

            {/* Confirm Password Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#353E5C' }}>
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm your password"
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

            {/* Signup Button */}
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
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>

            {/* Terms */}
            <p className="text-xs text-center mb-4" style={{ color: '#6D7586' }}>
              By signing up, you agree to our{' '}
              <Link href="/terms" className="font-medium hover:opacity-80" style={{ color: '#2370FF' }}>
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="font-medium hover:opacity-80" style={{ color: '#2370FF' }}>
                Privacy Policy
              </Link>
            </p>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1" style={{ height: '1px', backgroundColor: '#F1F3F7' }}></div>
              <span className="px-4 text-sm" style={{ color: '#6D7586' }}>or</span>
              <div className="flex-1" style={{ height: '1px', backgroundColor: '#F1F3F7' }}></div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-sm" style={{ color: '#6D7586' }}>
                Already have an account?{' '}
                <Link href="/login" className="font-semibold hover:opacity-80 transition-all" style={{ color: '#2370FF' }}>
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
