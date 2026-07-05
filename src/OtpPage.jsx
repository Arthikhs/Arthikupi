import React, { useState, useEffect, useRef, useCallback } from 'react';
import './OtpPage.css';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 120;
const DOT_COUNT = 36;

export default function OtpPage({ phone, countryCode, onBack, onSuccess }) {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [toast, setToast] = useState(true);

  const inputRefs = useRef([]);
  const timerRef = useRef(null);

  const maskedPhone = `${countryCode} ••••••${phone.slice(-4)}`;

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

  useEffect(() => {
    startTimer();
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(false), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);
    setOtpError('');
    if (value && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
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
        localStorage.setItem('arthik_token', data.token);
        onSuccess && onSuccess();
      } else {
        setOtpError(data.message || 'Invalid OTP. Please try again.');
      }
    } catch {
      setOtpError('Invalid OTP. Please try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setOtpError('');
    setToast(true);
    startTimer();
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
  };

  const formatTimer = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="otp-container">

      {/* ── TOAST ── */}
      {toast && (
        <div className="otp-toast">
          <span className="otp-toast-icon">✅</span>
          <span>OTP sent successfully to your registered mobile number.</span>
        </div>
      )}

      {/* ── LEFT PANEL ── */}
      <div className="otp-left-panel">
        <div className="otp-dot-pattern">
          {Array.from({ length: DOT_COUNT }).map((_, i) => <span key={i} />)}
        </div>
        <div className="otp-glow-circle" />

        <div className="otp-logo">
          <div className="otp-logo-icon">💳</div>
          <span className="otp-logo-text">ARTHIK PAYMENT</span>
        </div>

        <div className="otp-hero-content">
          <h1 className="otp-hero-heading">
            Pay <span className="otp-highlight">Smarter</span>,<br />
            Pay Faster 💳
          </h1>
          <p className="otp-hero-subtitle">
            Complete your payments securely with India's trusted digital payment platform.
          </p>
          <div className="otp-feature-cards">
            <div className="otp-feature-card">
              <span className="otp-feature-icon">⚡</span>
              <div>
                <div className="otp-feature-title">Instant Payments</div>
                <div className="otp-feature-desc">Send and receive money instantly.</div>
              </div>
            </div>
            <div className="otp-feature-card">
              <span className="otp-feature-icon">🛡️</span>
              <div>
                <div className="otp-feature-title">Bank-Level Security</div>
                <div className="otp-feature-desc">256-bit encryption and secure authentication.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="otp-trust-badge">
          <span className="otp-trust-dot" />
          Trusted by 10,000+ Users
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="otp-right-panel">
        <div className="otp-card">

          <div className="otp-shield-wrap">🔐</div>
          <h2 className="otp-title">Verify OTP</h2>
          <p className="otp-subtitle">
            We've sent a 6-digit verification code to<br />
            <strong className="otp-phone-highlight">{maskedPhone}</strong>
          </p>

          {otpError && <div className="otp-msg-error">{otpError}</div>}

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
            className="otp-verify-btn"
            onClick={handleVerify}
            disabled={otpLoading || otp.join('').length < OTP_LENGTH}
          >
            {otpLoading ? 'Verifying...' : 'Verify & Continue'}
          </button>

          <div className="otp-secure-badges">
            <span>🔒 Secure</span>
            <span>⚡ Fast</span>
            <span>✅ Trusted</span>
          </div>

          <div className="otp-bottom-links">
            <button className="otp-change-btn" onClick={onBack}>
              ← Change Mobile Number
            </button>
            <div className="otp-policy-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="otp-dot-sep">•</span>
              <a href="#terms">Terms &amp; Conditions</a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
