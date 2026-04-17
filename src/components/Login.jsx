import { useState } from 'react'
import { BookOpen, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react'

const CREDENTIALS = { username: 'Library Incharge', password: 'itlibrary@prec' }

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    if (form.username === CREDENTIALS.username && form.password === CREDENTIALS.password) {
      onLogin()
    } else {
      setError('Invalid credentials. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div style={styles.page}>
      {/* Animated background */}
      <div style={styles.bgGrid} />
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />

      <div style={styles.container} className="animate-in">
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoWrap}>
            <BookOpen size={28} color="#c9a84c" strokeWidth={1.5} />
          </div>
          <h1 style={styles.college}>Pravara Rural Engineering College, Loni</h1>
          <p style={styles.dept}>Department of Information Technology</p>
          <div style={styles.divider} />
          <h2 style={styles.title}>Library Management System</h2>
          <p style={styles.subtitle}>Staff Access Portal</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && (
            <div style={styles.error}>
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Username</label>
            <div style={styles.inputWrap}>
              <User size={16} color="var(--text-muted)" style={styles.inputIcon} />
              <input
                className="form-input"
                style={{ paddingLeft: '40px' }}
                type="text"
                placeholder="Enter your username"
                value={form.username}
                onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '16px' }}>
            <label className="form-label">Password</label>
            <div style={styles.inputWrap}>
              <Lock size={16} color="var(--text-muted)" style={styles.inputIcon} />
              <input
                className="form-input"
                style={{ paddingLeft: '40px', paddingRight: '44px' }}
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                required
                autoComplete="current-password"
              />
              <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(p => !p)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-gold btn-lg w-full"
            style={{ marginTop: '28px', justifyContent: 'center', position: 'relative' }}
            disabled={loading}
          >
            {loading ? (
              <span style={styles.spinner} />
            ) : (
              <>
                <Lock size={16} />
                Sign In to Library Portal
              </>
            )}
          </button>
        </form>

        <p style={styles.footer}>
          Managed by <span className="text-gold">Prof. Kalyani Bhandwalkar</span>
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-base)',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
  },
  bgGrid: {
    position: 'absolute', inset: 0,
    backgroundImage: 'linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
    pointerEvents: 'none',
  },
  bgGlow1: {
    position: 'absolute', top: '-20%', right: '-10%',
    width: '600px', height: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  bgGlow2: {
    position: 'absolute', bottom: '-20%', left: '-10%',
    width: '500px', height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(91,156,246,0.05) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  container: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-strong)',
    borderRadius: '20px',
    padding: '40px',
    width: '100%',
    maxWidth: '440px',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
    position: 'relative',
    zIndex: 1,
  },
  header: { textAlign: 'center', marginBottom: '32px' },
  logoWrap: {
    width: '64px', height: '64px',
    background: 'var(--gold-dim)',
    border: '1px solid var(--border-strong)',
    borderRadius: '16px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 16px',
  },
  college: {
    fontFamily: 'var(--font-display)',
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--gold)',
    letterSpacing: '0.02em',
    lineHeight: 1.3,
  },
  dept: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    marginTop: '4px',
    letterSpacing: '0.05em',
  },
  divider: {
    height: '1px',
    background: 'var(--border)',
    margin: '16px 0',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  subtitle: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    marginTop: '4px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  form: { display: 'flex', flexDirection: 'column' },
  inputWrap: { position: 'relative' },
  inputIcon: {
    position: 'absolute', left: '14px',
    top: '50%', transform: 'translateY(-50%)',
    pointerEvents: 'none',
  },
  eyeBtn: {
    position: 'absolute', right: '14px', top: '50%',
    transform: 'translateY(-50%)',
    background: 'none', border: 'none',
    color: 'var(--text-muted)', cursor: 'pointer',
    display: 'flex', alignItems: 'center',
    transition: 'color 0.2s',
  },
  error: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: 'var(--red-dim)',
    border: '1px solid rgba(240,96,96,0.25)',
    color: 'var(--red)',
    borderRadius: '8px',
    padding: '10px 14px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  spinner: {
    display: 'inline-block',
    width: '18px', height: '18px',
    border: '2px solid rgba(8,13,23,0.3)',
    borderTopColor: '#080d17',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  footer: {
    textAlign: 'center',
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '24px',
  },
}