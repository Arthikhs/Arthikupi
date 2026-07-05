import React, { useState, useEffect, useCallback } from 'react';
import './BankAccountsPage.css';
import './Dashboard.css';
import Sidebar from './Sidebar';

const API = 'http://localhost:8080/api/bank-accounts';

const QUICK_ACTIONS = [
  { icon: '💰', label: 'Check Balance',        bg: '#EEF2FF' },
  { icon: '📋', label: 'Mini Statement',        bg: '#F0FDF4' },
  { icon: '👥', label: 'Beneficiaries',         bg: '#FEF3C7' },
  { icon: '⚙️', label: 'Account Settings',      bg: '#F5F3FF' },
  { icon: '📥', label: 'Download Statement',    bg: '#FFF5F5' },
  { icon: '🗑️', label: 'Remove Account',        bg: '#FEF2F2' },
];

const SECURITY_ITEMS = [
  '🔒 Bank-grade 256-bit Encryption',
  '🏛️ RBI Compliance Certified',
  '✅ NPCI Certified Platform',
  '🛡️ Real-time Fraud Detection',
];

const EMPTY_FORM = {
  bankName: '', accountHolderName: '', accountNumber: '',
  confirmAccountNumber: '', ifscCode: '', branchName: '',
  accountType: 'SAVINGS', mobileNumber: '', isPrimary: false,
};

// ── Validation ────────────────────────────────────────────────────
function validate(form) {
  const errs = {};
  if (!form.bankName.trim())            errs.bankName = 'Bank name is required';
  if (!form.accountHolderName.trim())   errs.accountHolderName = 'Account holder name is required';
  if (!/^\d{9,18}$/.test(form.accountNumber)) errs.accountNumber = 'Account number must be 9–18 digits';
  if (form.accountNumber !== form.confirmAccountNumber) errs.confirmAccountNumber = 'Account numbers do not match';
  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifscCode.toUpperCase())) errs.ifscCode = 'Invalid IFSC code (e.g. HDFC0001234)';
  if (!form.branchName.trim())          errs.branchName = 'Branch name is required';
  if (form.mobileNumber && !/^\d{10}$/.test(form.mobileNumber)) errs.mobileNumber = 'Mobile number must be 10 digits';
  return errs;
}

// ── Add Bank Modal ────────────────────────────────────────────────
function AddBankModal({ onClose, onSaved }) {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errs, setErrs]     = useState({});
  const [loading, setLoading] = useState(false);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setErrs(e2 => ({ ...e2, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errors = validate(form);
    if (Object.keys(errors).length) { setErrs(errors); return; }
    setLoading(true);
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ifscCode: form.ifscCode.toUpperCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to add account');
      onSaved(data, 'Bank account added successfully! 🎉');
    } catch (err) {
      setErrs({ submit: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ba-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ba-modal">
        <div className="ba-modal-header">
          <span className="ba-modal-title">🏦 Add New Bank Account</span>
          <button className="ba-modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="ba-form" onSubmit={submit}>
          <div className="ba-form-row">
            <div className="ba-form-group">
              <label className="ba-form-label">Bank Name *</label>
              <input className={`ba-form-input${errs.bankName ? ' error' : ''}`}
                name="bankName" placeholder="e.g. HDFC Bank" value={form.bankName} onChange={change} />
              {errs.bankName && <span className="ba-form-error">{errs.bankName}</span>}
            </div>
            <div className="ba-form-group">
              <label className="ba-form-label">Account Holder Name *</label>
              <input className={`ba-form-input${errs.accountHolderName ? ' error' : ''}`}
                name="accountHolderName" placeholder="Full name" value={form.accountHolderName} onChange={change} />
              {errs.accountHolderName && <span className="ba-form-error">{errs.accountHolderName}</span>}
            </div>
          </div>

          <div className="ba-form-row">
            <div className="ba-form-group">
              <label className="ba-form-label">Account Number *</label>
              <input className={`ba-form-input${errs.accountNumber ? ' error' : ''}`}
                name="accountNumber" placeholder="Enter account number" value={form.accountNumber} onChange={change} />
              {errs.accountNumber && <span className="ba-form-error">{errs.accountNumber}</span>}
            </div>
            <div className="ba-form-group">
              <label className="ba-form-label">Confirm Account Number *</label>
              <input className={`ba-form-input${errs.confirmAccountNumber ? ' error' : ''}`}
                name="confirmAccountNumber" placeholder="Re-enter account number"
                value={form.confirmAccountNumber} onChange={change} />
              {errs.confirmAccountNumber && <span className="ba-form-error">{errs.confirmAccountNumber}</span>}
            </div>
          </div>

          <div className="ba-form-row">
            <div className="ba-form-group">
              <label className="ba-form-label">IFSC Code *</label>
              <input className={`ba-form-input${errs.ifscCode ? ' error' : ''}`}
                name="ifscCode" placeholder="e.g. HDFC0001234"
                value={form.ifscCode} onChange={e => change({ target: { name: 'ifscCode', value: e.target.value.toUpperCase() } })} />
              {errs.ifscCode && <span className="ba-form-error">{errs.ifscCode}</span>}
            </div>
            <div className="ba-form-group">
              <label className="ba-form-label">Branch Name *</label>
              <input className={`ba-form-input${errs.branchName ? ' error' : ''}`}
                name="branchName" placeholder="Branch name" value={form.branchName} onChange={change} />
              {errs.branchName && <span className="ba-form-error">{errs.branchName}</span>}
            </div>
          </div>

          <div className="ba-form-row">
            <div className="ba-form-group">
              <label className="ba-form-label">Account Type *</label>
              <select className="ba-form-select" name="accountType" value={form.accountType} onChange={change}>
                <option value="SAVINGS">Savings Account</option>
                <option value="CURRENT">Current Account</option>
                <option value="SALARY">Salary Account</option>
              </select>
            </div>
            <div className="ba-form-group">
              <label className="ba-form-label">Mobile Number</label>
              <input className={`ba-form-input${errs.mobileNumber ? ' error' : ''}`}
                name="mobileNumber" placeholder="10-digit mobile number"
                value={form.mobileNumber} onChange={change} maxLength={10} />
              {errs.mobileNumber && <span className="ba-form-error">{errs.mobileNumber}</span>}
            </div>
          </div>

          <label className="ba-form-check">
            <input type="checkbox" name="isPrimary" checked={form.isPrimary} onChange={change} />
            <span>Set as Primary Account</span>
          </label>

          {errs.submit && <span className="ba-form-error" style={{textAlign:'center'}}>{errs.submit}</span>}

          <button className="ba-submit-btn" type="submit" disabled={loading}>
            {loading ? '⏳ Adding Account...' : '🏦 Add Bank Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────
export default function BankAccountsPage({ onBack, onLogout, onNavigate }) {
  const [accounts, setAccounts]   = useState([]);
  const [summary, setSummary]     = useState({});
  const [activities, setActivities] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading]     = useState(true);
  const [toast, setToast]         = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [accRes, sumRes, actRes] = await Promise.all([
        fetch(API), fetch(`${API}/summary`), fetch(`${API}/recent-activities`),
      ]);
      if (accRes.ok) setAccounts(await accRes.json());
      if (sumRes.ok) setSummary(await sumRes.json());
      if (actRes.ok) setActivities(await actRes.json());
    } catch {
      // backend may not be running — use demo data
      setAccounts(DEMO_ACCOUNTS);
      setSummary({ totalLinkedAccounts: 2, totalAvailableBalance: '1,74,560.00', primaryBank: 'HDFC Bank', lastUpdated: 'Just now' });
      setActivities(DEMO_ACTIVITIES);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this bank account?')) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (res.ok) { setAccounts(a => a.filter(x => x.id !== id)); showToast('Account removed'); }
    } catch { showToast('Failed to remove account', 'error'); }
  };

  const handleSaved = (newAcc, msg) => {
    setAccounts(prev => {
      const updated = newAcc.isPrimary ? prev.map(a => ({ ...a, isPrimary: false })) : prev;
      return [...updated, newAcc];
    });
    setShowModal(false);
    showToast(msg);
    fetchAll();
  };

  const mask = (acc) => acc?.maskedAccountNumber || acc?.accountNumber || '•••• ••••';

  return (
    <div className="ba-layout">
      <Sidebar active="bank" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="ba-main">
        {/* ── TOPNAV ── */}
        <header className="ba-topnav">
          <div className="ba-topnav-left">
            <button className="ba-back-btn" onClick={onBack}>← Back</button>
            <div className="ba-topnav-title">
              <h2>Bank Accounts</h2>
              <p>Manage your linked bank accounts securely</p>
            </div>
          </div>
          <div className="ba-search">
            <span>🔍</span>
            <input placeholder="Search accounts, transactions..." />
          </div>
          <div className="ba-topnav-right">
            <button className="ba-notif-btn">🔔<span className="ba-notif-badge" /></button>
            <div className="ba-avatar">A</div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <main className="ba-content">

          {/* ── HERO BANNER ── */}
          <div className="ba-hero">
            <div className="ba-hero-blob ba-hero-blob-1" />
            <div className="ba-hero-blob ba-hero-blob-2" />
            <div className="ba-hero-blob ba-hero-blob-3" />

            <div className="ba-hero-illus">🏛️</div>

            <div className="ba-hero-center">
              <div className="ba-hero-badge">🏦 Secure Banking</div>
              <h1 className="ba-hero-heading">
                Your Bank,<br /><span>Your Way</span>
              </h1>
              <p className="ba-hero-sub">
                Securely manage all your linked bank accounts in one place.<br />
                Add, view, and control your accounts with bank-grade security.
              </p>
              <button className="ba-hero-btn" onClick={() => setShowModal(true)}>
                + Add New Bank Account
              </button>
            </div>

            <div className="ba-hero-right">
              <div className="ba-hero-stat-card">
                <div className="ba-hero-stat-val">{summary.totalLinkedAccounts ?? accounts.length}</div>
                <div className="ba-hero-stat-label">Linked Accounts</div>
              </div>
              <div className="ba-hero-stat-card">
                <div className="ba-hero-stat-val">₹{summary.totalAvailableBalance ?? '—'}</div>
                <div className="ba-hero-stat-label">Total Balance</div>
              </div>
            </div>
          </div>

          {/* ── SUMMARY CARDS ── */}
          <div className="ba-summary">
            <div className="ba-sum-card">
              <div className="ba-sum-icon blue">🏦</div>
              <div>
                <div className="ba-sum-val">{summary.totalLinkedAccounts ?? accounts.length}</div>
                <div className="ba-sum-label">Total Linked Accounts</div>
                <div className="ba-sum-sub">Active accounts</div>
              </div>
            </div>
            <div className="ba-sum-card">
              <div className="ba-sum-icon green">💰</div>
              <div>
                <div className="ba-sum-val">₹{summary.totalAvailableBalance ?? '0'}</div>
                <div className="ba-sum-label">Total Available Balance</div>
                <div className="ba-sum-sub">Across all accounts</div>
              </div>
            </div>
            <div className="ba-sum-card">
              <div className="ba-sum-icon purple">⭐</div>
              <div>
                <div className="ba-sum-val">{summary.primaryBank ?? '—'}</div>
                <div className="ba-sum-label">Primary Bank</div>
                <div className="ba-sum-sub">Default account</div>
              </div>
            </div>
            <div className="ba-sum-card">
              <div className="ba-sum-icon yellow">🕐</div>
              <div>
                <div className="ba-sum-val" style={{fontSize:14}}>{summary.lastUpdated ?? '—'}</div>
                <div className="ba-sum-label">Last Updated</div>
                <div className="ba-sum-sub">Sync status</div>
              </div>
            </div>
          </div>

          {/* ── MAIN GRID ── */}
          <div className="ba-grid">

            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

              {/* Linked Bank Accounts */}
              <div className="ba-card">
                <div className="ba-card-header">
                  <span className="ba-card-title">Linked Bank Accounts</span>
                  <button className="ba-card-link" style={{border:'none',background:'none',cursor:'pointer'}}
                    onClick={() => setShowModal(true)}>+ Add Account</button>
                </div>

                {loading ? (
                  <div className="ba-empty"><div className="ba-empty-icon">⏳</div><div>Loading accounts...</div></div>
                ) : accounts.length === 0 ? (
                  <div className="ba-empty">
                    <div className="ba-empty-icon">🏦</div>
                    <div className="ba-empty-title">No bank accounts linked</div>
                    <div className="ba-empty-sub">Click "Add Account" to link your first bank account</div>
                  </div>
                ) : (
                  <div className="ba-accounts-grid">
                    {accounts.map(acc => (
                      <div key={acc.id} className={`ba-account-card${acc.isPrimary ? ' primary-card' : ''}`}>
                        <div className="ba-acc-top">
                          <div className="ba-acc-logo">{acc.bankLogo || '🏦'}</div>
                          <div className="ba-acc-badges">
                            {acc.isPrimary && <span className="ba-primary-badge">PRIMARY</span>}
                            {acc.isActive  && <span className="ba-active-badge">ACTIVE</span>}
                          </div>
                          <button className="ba-menu-btn" onClick={() => handleDelete(acc.id)} title="Remove">⋮</button>
                        </div>
                        <div className="ba-acc-bank">{acc.bankName}</div>
                        <div className="ba-acc-type">{acc.accountType} Account</div>
                        <div className="ba-acc-number">{mask(acc)}</div>
                        <div className="ba-acc-ifsc">IFSC: {acc.ifscCode}</div>
                        <div className="ba-acc-balance-label">Available Balance</div>
                        <div className="ba-acc-balance">
                          ₹{acc.availableBalance != null ? Number(acc.availableBalance).toLocaleString('en-IN') : '0'}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="ba-card">
                <div className="ba-card-header">
                  <span className="ba-card-title">Quick Actions</span>
                </div>
                <div className="ba-quick-grid">
                  {QUICK_ACTIONS.map((q, i) => (
                    <div className="ba-quick-item" key={i} style={{ background: q.bg }}>
                      <div className="ba-quick-icon" style={{ background: 'rgba(255,255,255,0.7)' }}>{q.icon}</div>
                      <span className="ba-quick-label">{q.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Bank Activities */}
              <div className="ba-card">
                <div className="ba-card-header">
                  <span className="ba-card-title">Recent Bank Activities</span>
                  <span className="ba-card-link">View All →</span>
                </div>
                <div className="ba-activity-list">
                  {activities.map((a, i) => {
                    const isCredit = a.amount?.startsWith('+');
                    return (
                      <div className="ba-activity-item" key={i}>
                        <div className="ba-activity-left">
                          <div className="ba-activity-icon" style={{ background: isCredit ? '#F0FDF4' : '#FEF2F2' }}>
                            {a.icon}
                          </div>
                          <div>
                            <div className="ba-activity-name">{a.type}</div>
                            <div className="ba-activity-time">{a.bank} · {a.time}</div>
                          </div>
                        </div>
                        <div className="ba-activity-right">
                          <div className={`ba-activity-amount ${isCredit ? 'credit' : 'debit'}`}>{a.amount}</div>
                          <span className="ba-activity-status">{a.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Security Card */}
              <div className="ba-security">
                <div className="ba-security-title">🛡️ Security & Compliance</div>
                <div className="ba-security-items">
                  {SECURITY_ITEMS.map((item, i) => (
                    <div className="ba-security-item" key={i}>
                      <div className="ba-security-dot" />
                      <span className="ba-security-text">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Account CTA */}
              <div className="ba-card" style={{ textAlign: 'center', padding: 28 }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🏦</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 6 }}>
                  Link Another Bank
                </div>
                <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 20, lineHeight: 1.6 }}>
                  Add more bank accounts to manage all your finances in one place.
                </div>
                <button className="ba-submit-btn" style={{ height: 44, fontSize: 14 }}
                  onClick={() => setShowModal(true)}>
                  + Add Bank Account
                </button>
              </div>

            </div>
          </div>
        </main>

        {/* ── FOOTER ── */}
        <footer className="ba-footer">
          <span>© 2026 Arthik Payment · Version 1.0.0</span>
          <div className="ba-footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
            <a href="#support">Support</a>
          </div>
        </footer>
      </div>

      {/* ── MODAL ── */}
      {showModal && <AddBankModal onClose={() => setShowModal(false)} onSaved={handleSaved} />}

      {/* ── TOAST ── */}
      {toast && <div className={`ba-toast ${toast.type}`}>{toast.type === 'success' ? '✅' : '❌'} {toast.msg}</div>}
    </div>
  );
}

// ── Demo data (used when backend is offline) ──────────────────────
const DEMO_ACCOUNTS = [
  { id: 1, bankName: 'HDFC Bank',  accountHolderName: 'Arthik Payment', accountNumber: '1234567823',
    maskedAccountNumber: '•••• •••• 7823', ifscCode: 'HDFC0001234', branchName: 'Bangalore Main',
    accountType: 'SAVINGS', availableBalance: 124560, isPrimary: true,  isActive: true, bankLogo: '🔵' },
  { id: 2, bankName: 'SBI Bank',   accountHolderName: 'Arthik Payment', accountNumber: '9876543210',
    maskedAccountNumber: '•••• •••• 3210', ifscCode: 'SBIN0001234', branchName: 'MG Road Branch',
    accountType: 'SAVINGS', availableBalance: 50000,  isPrimary: false, isActive: true, bankLogo: '🟣' },
];

const DEMO_ACTIVITIES = [
  { icon: '💰', type: 'Money Received', bank: 'HDFC Bank',  time: '2 mins ago',   amount: '+₹2,850', status: 'completed' },
  { icon: '💸', type: 'Money Sent',     bank: 'SBI Bank',   time: '1 hour ago',   amount: '-₹1,500', status: 'completed' },
  { icon: '📱', type: 'UPI Transfer',   bank: 'ICICI Bank', time: '3 hours ago',  amount: '-₹500',   status: 'completed' },
  { icon: '🔄', type: 'Auto Debit',     bank: 'Axis Bank',  time: 'Yesterday',    amount: '-₹1,200', status: 'completed' },
  { icon: '↩️', type: 'Refund',         bank: 'Kotak Bank', time: '2 days ago',   amount: '+₹349',   status: 'completed' },
];
