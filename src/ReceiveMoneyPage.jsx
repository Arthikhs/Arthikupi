import React, { useState } from 'react';
import './ReceiveMoneyPage.css';
import './Dashboard.css';
import Sidebar from './Sidebar';

const TABS = ['QR Code', 'UPI ID', 'Phone Number', 'Bank Account', 'Request Money'];

const RECEIVED_PAYMENTS = [
  { name: 'Rahul Kumar',  init: 'RK', method: 'UPI',           status: 'completed', amount: '+₹1,500', date: '04 Jul 2026' },
  { name: 'Priya Sharma', init: 'PS', method: 'Bank Transfer',  status: 'completed', amount: '+₹2,850', date: '03 Jul 2026' },
  { name: 'Amit Verma',   init: 'AV', method: 'UPI',           status: 'pending',   amount: '+₹500',   date: '03 Jul 2026' },
  { name: 'Suresh Patel', init: 'SP', method: 'Phone Pay',     status: 'completed', amount: '+₹3,200', date: '02 Jul 2026' },
  { name: 'Neha Verma',   init: 'NV', method: 'UPI',           status: 'failed',    amount: '+₹750',   date: '01 Jul 2026' },
];

const RECENT_REQUESTS = [
  { name: 'Rahul Kumar',  init: 'RK', amount: '₹1,500', time: '2 mins ago'  },
  { name: 'Priya Sharma', init: 'PS', amount: '₹2,000', time: '1 hour ago'  },
  { name: 'Amit Verma',   init: 'AV', amount: '₹500',   time: '3 hours ago' },
  { name: 'Kavya Reddy',  init: 'KR', amount: '₹3,500', time: 'Yesterday'   },
];

const ANALYTICS = [
  { label: 'UPI Payments',    val: '₹45,200', pct: 85, color: '#4F46E5' },
  { label: 'Bank Transfer',   val: '₹28,500', pct: 60, color: '#22C55E' },
  { label: 'Phone Pay',       val: '₹15,800', pct: 40, color: '#F59E0B' },
  { label: 'QR Code',         val: '₹8,200',  pct: 22, color: '#EF4444' },
];

// Simple QR pattern generator
function QRPattern() {
  const pattern = [
    [1,1,1,1,1,1,1,0],[1,0,0,0,0,0,1,0],[1,0,1,1,1,0,1,0],[1,0,1,0,1,0,1,0],
    [1,0,1,1,1,0,1,0],[1,0,0,0,0,0,1,0],[1,1,1,1,1,1,1,0],[0,1,0,1,0,1,0,1],
  ];
  return (
    <div className="rm-qr-inner">
      {pattern.flat().map((cell, i) => (
        <div key={i} className="rm-qr-cell" style={{ background: cell ? '#111827' : 'transparent' }} />
      ))}
    </div>
  );
}

export default function ReceiveMoneyPage({ onBack, onLogout, onNavigate }) {
  const [activeTab, setActiveTab] = useState('QR Code');
  const [copied, setCopied]       = useState(false);
  const [form, setForm]           = useState({ name: '', amount: '', note: '', phone: '' });

  const handleCopy = () => {
    navigator.clipboard?.writeText('arthik@upi');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'QR Code':
        return (
          <div className="rm-qr-section">
            <div className="rm-qr-box">
              <QRPattern />
              <div className="rm-qr-logo">💳</div>
            </div>
            <div className="rm-qr-name">Arthik Payment</div>
            <div className="rm-qr-upi">arthik@upi</div>
            <div className="rm-qr-actions">
              <button className="rm-qr-btn primary">📥 Download QR</button>
              <button className="rm-qr-btn secondary">📤 Share QR</button>
            </div>
          </div>
        );

      case 'UPI ID':
        return (
          <div className="rm-upi-section">
            <div className="rm-upi-display">
              <div>
                <div className="rm-upi-id">arthik@upi</div>
                <div className="rm-upi-label">Your UPI ID</div>
              </div>
              <button className="rm-copy-btn" onClick={handleCopy}>
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="rm-upi-display">
              <div>
                <div className="rm-upi-id">arthik.payment@hdfc</div>
                <div className="rm-upi-label">Alternate UPI ID</div>
              </div>
              <button className="rm-copy-btn" onClick={handleCopy}>📋 Copy</button>
            </div>
            <div style={{background:'#EEF2FF',borderRadius:14,padding:'14px 18px',fontSize:13,color:'#4F46E5',fontWeight:500}}>
              💡 Share your UPI ID with anyone to receive money instantly
            </div>
          </div>
        );

      case 'Phone Number':
        return (
          <div className="rm-upi-section">
            <div className="rm-upi-display">
              <div>
                <div className="rm-upi-id">+91 91139 31840</div>
                <div className="rm-upi-label">Registered Mobile Number</div>
              </div>
              <button className="rm-copy-btn" onClick={handleCopy}>
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div style={{background:'#F0FDF4',borderRadius:14,padding:'14px 18px',fontSize:13,color:'#16A34A',fontWeight:500}}>
              ✅ Your phone number is linked to UPI. Anyone can send money using this number.
            </div>
          </div>
        );

      case 'Bank Account':
        return (
          <div className="rm-upi-section">
            {[
              { label: 'Account Holder', val: 'Arthik Payment' },
              { label: 'Account Number', val: '•••• •••• 7823' },
              { label: 'IFSC Code',      val: 'HDFC0001234' },
              { label: 'Bank Name',      val: 'HDFC Bank' },
              { label: 'Branch',         val: 'Bangalore Main Branch' },
            ].map((row, i) => (
              <div className="rm-upi-display" key={i}>
                <div>
                  <div className="rm-upi-id">{row.val}</div>
                  <div className="rm-upi-label">{row.label}</div>
                </div>
                <button className="rm-copy-btn" onClick={handleCopy}>📋 Copy</button>
              </div>
            ))}
          </div>
        );

      case 'Request Money':
        return (
          <div className="rm-form">
            <div className="rm-form-row">
              <div className="rm-form-group">
                <label className="rm-form-label">Recipient Name</label>
                <input className="rm-form-input" name="name" placeholder="Enter name" value={form.name} onChange={handleFormChange} />
              </div>
              <div className="rm-form-group">
                <label className="rm-form-label">Phone / UPI ID</label>
                <input className="rm-form-input" name="phone" placeholder="Phone or UPI ID" value={form.phone} onChange={handleFormChange} />
              </div>
            </div>
            <div className="rm-form-group">
              <label className="rm-form-label">Amount (₹)</label>
              <input className="rm-form-input" name="amount" type="number" placeholder="Enter amount" value={form.amount} onChange={handleFormChange} />
            </div>
            <div className="rm-form-group">
              <label className="rm-form-label">Note (Optional)</label>
              <input className="rm-form-input" name="note" placeholder="Add a note..." value={form.note} onChange={handleFormChange} />
            </div>
            <button className="rm-submit-btn">📤 Send Request</button>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="rm-layout">
      <Sidebar active="receive" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="rm-main">
        {/* ── TOPNAV ── */}
        <header className="rm-topnav">
          <div className="rm-topnav-left">
            <button className="rm-back-btn" onClick={onBack}>← Back</button>
            <div className="rm-topnav-title">
              <h2>Receive Money</h2>
              <p>Accept payments via QR, UPI, phone or bank account</p>
            </div>
          </div>
          <div className="rm-search">
            <span>🔍</span>
            <input placeholder="Search contacts, transactions, users..." />
          </div>
          <div className="rm-topnav-right">
            <button className="rm-notif-btn">🔔<span className="rm-notif-badge" /></button>
            <div className="rm-avatar">A</div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <main className="rm-content">

          {/* Hero Banner */}
          <div className="rm-hero">
            <div className="rm-hero-blob-1" />
            <div className="rm-hero-blob-2" />
            <div className="rm-hero-illus">💰</div>
            <div className="rm-hero-center">
              <div className="rm-hero-badge">💰 Instant Receive</div>
              <h1 className="rm-hero-heading">
                Receive Money<br />
                <span>Instantly</span>
              </h1>
              <p className="rm-hero-sub">
                Accept payments from anyone using QR code, UPI ID,<br />
                phone number, or bank account transfer.
              </p>
              <div className="rm-hero-stats">
                <div className="rm-hero-stat">
                  <span className="rm-hero-stat-val">₹95K+</span>
                  <span className="rm-hero-stat-label">This Month</span>
                </div>
                <div className="rm-hero-stat-div" />
                <div className="rm-hero-stat">
                  <span className="rm-hero-stat-val">248</span>
                  <span className="rm-hero-stat-label">Transactions</span>
                </div>
                <div className="rm-hero-stat-div" />
                <div className="rm-hero-stat">
                  <span className="rm-hero-stat-val">4.9★</span>
                  <span className="rm-hero-stat-label">Trust Score</span>
                </div>
              </div>
            </div>
            <div className="rm-hero-right">
              <button className="rm-share-btn">📤 Share Payment Link</button>
              <button className="rm-request-btn">📋 Request Money</button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="rm-grid">

            {/* Left — Main Content */}
            <div style={{display:'flex', flexDirection:'column', gap:24}}>

              {/* Tabs + Content */}
              <div className="rm-card">
                <div className="rm-card-header">
                  <span className="rm-card-title">Receive Options</span>
                </div>
                <div className="rm-tabs">
                  {TABS.map(t => (
                    <button key={t} className={`rm-tab${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
                  ))}
                </div>
                {renderTabContent()}
              </div>

              {/* Money Received Summary */}
              <div className="rm-card">
                <div className="rm-card-header">
                  <span className="rm-card-title">Money Received Summary</span>
                  <span style={{fontSize:12,color:'#6B7280',background:'#F3F4F6',padding:'4px 10px',borderRadius:8}}>July 2026</span>
                </div>
                <div className="rm-summary-cards">
                  <div className="rm-sum-card green">
                    <div className="rm-sum-icon">💰</div>
                    <div><div className="rm-sum-val">₹95,000</div><div className="rm-sum-label">Total Received</div></div>
                  </div>
                  <div className="rm-sum-card blue">
                    <div className="rm-sum-icon">📊</div>
                    <div><div className="rm-sum-val">248</div><div className="rm-sum-label">Transactions</div></div>
                  </div>
                  <div className="rm-sum-card yellow">
                    <div className="rm-sum-icon">⏳</div>
                    <div><div className="rm-sum-val">₹3,200</div><div className="rm-sum-label">Pending</div></div>
                  </div>
                </div>
              </div>

              {/* Recent Received Payments */}
              <div className="rm-card">
                <div className="rm-card-header">
                  <span className="rm-card-title">Recent Received Payments</span>
                  <a className="rm-card-link">View All →</a>
                </div>
                <table className="rm-table">
                  <thead>
                    <tr>
                      <th>Sender</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECEIVED_PAYMENTS.map((t, i) => (
                      <tr key={i}>
                        <td>
                          <div className="rm-txn-name-wrap">
                            <div className="rm-txn-avatar">{t.init}</div>
                            <div>
                              <div className="rm-txn-name">{t.name}</div>
                              <div className="rm-txn-sub">{t.method}</div>
                            </div>
                          </div>
                        </td>
                        <td>{t.method}</td>
                        <td><span className={`rm-status-badge ${t.status}`}>{t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
                        <td>{t.date}</td>
                        <td><span className="rm-amount-credit">{t.amount}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="rm-right">

              {/* Payment Analytics */}
              <div className="rm-card">
                <div className="rm-card-header">
                  <span className="rm-card-title">Payment Analytics</span>
                </div>
                <div className="rm-analytics-bars">
                  {ANALYTICS.map((a, i) => (
                    <div className="rm-bar-row" key={i}>
                      <div className="rm-bar-label-row">
                        <span className="rm-bar-label">{a.label}</span>
                        <span className="rm-bar-val">{a.val}</span>
                      </div>
                      <div className="rm-bar-track">
                        <div className="rm-bar-fill" style={{ width: `${a.pct}%`, background: a.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Requests */}
              <div className="rm-card">
                <div className="rm-card-header">
                  <span className="rm-card-title">Recent Requests</span>
                  <span className="rm-card-link">View All</span>
                </div>
                <div className="rm-req-list">
                  {RECENT_REQUESTS.map((r, i) => (
                    <div className="rm-req-item" key={i}>
                      <div className="rm-req-left">
                        <div className="rm-req-avatar">{r.init}</div>
                        <div>
                          <div className="rm-req-name">{r.name}</div>
                          <div className="rm-req-time">{r.time}</div>
                        </div>
                      </div>
                      <span className="rm-req-amount">{r.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Card */}
              <div className="rm-security">
                <div className="rm-security-icon">🛡️</div>
                <div className="rm-security-title">100% Secure Payments</div>
                <div className="rm-security-sub">All transactions are protected with bank-grade 256-bit encryption and real-time fraud detection.</div>
              </div>

            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="rm-footer">
          <span>© 2026 Arthik Payment · Version 1.0.0</span>
          <div className="rm-footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
            <a href="#support">Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
