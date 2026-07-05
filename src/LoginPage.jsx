import React, { useState, useEffect, useRef, useCallback } from 'react';
import './LoginPage.css';

const DOT_COUNT = 36;
const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

export default function LoginPage({ onSuccess }) {
  // ── Login state
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ── OTP state
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);

  // ── Toast state
  const [toast, setToast] = useState(false);

  const inputRefs = useRef([]);
  const timerRef = useRef(null);

  // Masked phone display e.g. +91 ••••••1234
  const maskedPhone = `${countryCode} ••••••${phone.slice(-4)}`;

  // ── Start countdown
  const startTimer = useCallback(() => {
    setTimer(RESEND_SECONDS);
    setCanResend(false);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  // ── Handle Continue (login)
  const handleContinue = async () => {
    if (phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: countryCode + phone }),
      });
      const data = await res.json();
      if (res.ok) {
        onSuccess(phone, countryCode);
      } else {
        setError(data.message || 'Something went wrong.');
      }
    } catch {
      // Allow UI demo even without backend
      onSuccess(phone, countryCode);
    } finally {
      setLoading(false);
    }
  };

  // ── OTP input handlers
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);
    setOtpError('');
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) inputRefs.current[index - 1]?.focus();
    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    const updated = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((ch, i) => { updated[i] = ch; });
    setOtp(updated);
    const nextEmpty = updated.findIndex(v => !v);
    inputRefs.current[nextEmpty === -1 ? OTP_LENGTH - 1 : nextEmpty]?.focus();
  };

  // ── Verify OTP
  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      setOtpError('Please enter the complete 6-digit OTP.');
      return;
    }
    setOtpLoading(true);
    setOtpError('');
    try {
      const res = await fetch('http://localhost:8080/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: countryCode + phone, otp: code }),
      });
      const data = await res.json();
      if (res.ok) {
        alert('✅ Verified successfully! Welcome to Arthik Payment.');
      } else {
        setOtpError(data.message || 'Invalid OTP. Please try again.');
      }
    } catch {
      setOtpError('Invalid OTP. Please try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  // ── Resend OTP
  const handleResend = async () => {
    if (!canResend) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setOtpError('');
    startTimer();
    showToast();
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
  };

  const formatTimer = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ── Left panel (shared)
  const LeftPanel = (
    <div className="left-panel">
      <div className="dot-pattern">
        {Array.from({ length: DOT_COUNT }).map((_, i) => <span key={i} />)}
      </div>
      <div className="glow-circle" />

      <div className="logo">
        <div className="logo-icon">💳</div>
        <span className="logo-text">ARTHIK PAYMENT</span>
      </div>

      <div className="hero-content">
        <h1 className="hero-heading">
          Pay <span className="highlight">Smarter</span>,<br />
          Pay Faster 💳
        </h1>
        <p className="hero-subtitle">
          Complete your payments securely with India's trusted digital payment platform.
        </p>
        <div className="feature-cards">
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <div>
              <div className="feature-title">Instant Payments</div>
              <div className="feature-desc">Send and receive money instantly.</div>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🛡️</span>
            <div>
              <div className="feature-title">Bank-Level Security</div>
              <div className="feature-desc">256-bit encryption and secure authentication.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="trust-badge">
        <span className="trust-dot" />
        Trusted by 10,000+ Users
      </div>
    </div>
  );

  return (
    <div className="login-container">
      {/* ── SUCCESS TOAST ── */}
      {toast && (
        <div className="toast">
          <span className="toast-icon">✅</span>
          <span>OTP sent successfully to your registered mobile number.</span>
        </div>
      )}

      {LeftPanel}

      {/* ── RIGHT PANEL ── */}
      <div className="right-panel">

        {/* ════ LOGIN VIEW ════ */}
        {!showOtp && (
          <div className="login-card">
            <div className="wallet-icon-wrap">💳</div>
            <h2 className="login-title">Login / Signup</h2>
            <p className="login-subtitle">
              Enter your mobile number to continue securely with Arthik Payment.
            </p>

            {error && <div className="msg error">{error}</div>}

            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <div className="phone-input-wrap">
                <div className="country-select">
                  🇮🇳&nbsp;
                  <select value={countryCode} onChange={e => setCountryCode(e.target.value)}>
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+971">+971</option>
                    <option value="+65">+65</option>
                  </select>
                </div>
                <input
                  className="phone-input"
                  type="tel"
                  maxLength={10}
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={e => e.key === 'Enter' && handleContinue()}
                />
              </div>
            </div>

            <button className="continue-btn" onClick={handleContinue} disabled={loading}>
              {loading ? 'Sending OTP...' : 'Continue'}
            </button>

            <div className="secure-badges">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>✅ Trusted</span>
            </div>

            <p className="disclaimer">
              By continuing, you agree to our{' '}
              <a href="#terms">Terms &amp; Conditions</a> and{' '}
              <a href="#privacy">Privacy Policy</a>.
            </p>
          </div>
        )}

        {/* ════ OTP VIEW ════ */}
        {showOtp && (
          <div className="login-card">
            <div className="otp-shield-wrap">🔐</div>
            <h2 className="login-title">Verify OTP</h2>
            <p className="login-subtitle">
              We've sent a 6-digit verification code to<br />
              <strong className="otp-phone">{maskedPhone}</strong>
            </p>

            {otpError && <div className="msg error">{otpError}</div>}

            {/* OTP Boxes */}
            <div className="otp-boxes" onPaste={handleOtpPaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={el => (inputRefs.current[i] = el)}
                  className={`otp-box${digit ? ' otp-filled' : ''}`}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(i, e.target.value)}
                  onKeyDown={e => handleOtpKeyDown(i, e)}
                  onFocus={e => e.target.select()}
                />
              ))}
            </div>

            {/* Countdown / Resend */}
            <div className="otp-resend-row">
              {!canResend ? (
                <span className="otp-timer">Resend OTP in <strong>{formatTimer(timer)}</strong></span>
              ) : (
                <span className="otp-resend-text">
                  Didn't receive the OTP?{' '}
                  <button className="resend-btn" onClick={handleResend}>Resend OTP</button>
                </span>
              )}
            </div>

            <button
              className="continue-btn"
              onClick={handleVerify}
              disabled={otpLoading || otp.join('').length < OTP_LENGTH}
            >
              {otpLoading ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="secure-badges">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>✅ Trusted</span>
            </div>

            <div className="otp-bottom-links">
              <button className="otp-link-btn" onClick={() => { setShowOtp(false); setOtp(Array(OTP_LENGTH).fill('')); setOtpError(''); }}>
                ← Change Mobile Number
              </button>
              <div className="otp-policy-links">
                <a href="#privacy">Privacy Policy</a>
                <span className="dot-sep">•</span>
                <a href="#terms">Terms &amp; Conditions</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
