'use client'
import React, { useEffect } from 'react'

const ComingSoon = ({ title = "Coming Soon" }) => {
  useEffect(() => {
    const googleFontsLink = document.createElement('link')
    googleFontsLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
    googleFontsLink.rel = 'stylesheet'
    document.head.appendChild(googleFontsLink)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F8F9FF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', textAlign: 'center' }}>
        {/* Construction Animation */}
        <div style={{
          position: 'relative',
          marginBottom: '3rem',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Animated Construction Cone */}
          <div style={{
            animation: 'bounce 2s ease-in-out infinite',
            fontSize: '120px',
            filter: 'drop-shadow(0 10px 30px rgba(35, 112, 255, 0.3))'
          }}>
            🚧
          </div>
        </div>

        {/* Main Message */}
        <h1 style={{
          fontSize: '48px',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #2370FF 0%, #679CFF 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1.5rem',
          animation: 'fadeInUp 1s ease-out'
        }}>
          Stay Tuned! 🎉
        </h1>

        <h2 style={{
          fontSize: '24px',
          fontWeight: 600,
          color: '#353E5C',
          marginBottom: '1rem',
          animation: 'fadeInUp 1s ease-out 0.2s both'
        }}>
          Something Next-Level is Dropping Soon
        </h2>

        <p style={{
          fontSize: '18px',
          color: '#6D7586',
          marginBottom: '3rem',
          lineHeight: '1.6',
          animation: 'fadeInUp 1s ease-out 0.4s both'
        }}>
          We&apos;re building something amazing for you! The <span style={{ fontWeight: 600, color: '#2370FF' }}>{title}</span> feature is under construction and will be ready soon.
        </p>

        {/* Progress Bar Animation */}
        <div style={{
          width: '100%',
          height: '8px',
          backgroundColor: '#E1E4ED',
          borderRadius: '999px',
          overflow: 'hidden',
          animation: 'fadeInUp 1s ease-out 0.6s both'
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #2370FF, #679CFF)',
            borderRadius: '999px',
            animation: 'progressLoad 2s ease-in-out infinite'
          }} />
        </div>

        {/* Tools Animation */}
        <div style={{
          marginTop: '3rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          fontSize: '40px',
          animation: 'fadeInUp 1s ease-out 0.8s both'
        }}>
          <span style={{ animation: 'rotate 3s linear infinite' }}>⚙️</span>
          <span style={{ animation: 'bounce 2s ease-in-out infinite 0.3s' }}>🔨</span>
          <span style={{ animation: 'rotate 3s linear infinite reverse' }}>🔧</span>
          <span style={{ animation: 'bounce 2s ease-in-out infinite 0.6s' }}>🛠️</span>
        </div>

        {/* Notification Message */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          backgroundColor: '#EBF1FF',
          border: '2px solid #B2CDFF',
          borderRadius: '12px',
          animation: 'fadeInUp 1s ease-out 1s both'
        }}>
          <p style={{
            fontSize: '14px',
            color: '#2370FF',
            fontWeight: 600,
            margin: 0
          }}>
            💡 Meanwhile, explore our other amazing features!
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progressLoad {
          0% {
            width: 0%;
          }
          50% {
            width: 70%;
          }
          100% {
            width: 0%;
          }
        }
      `}</style>
    </div>
  )
}

export default ComingSoon
