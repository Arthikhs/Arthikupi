import React, { useState } from 'react';
import './SendMoneyPage.css';
import './Dashboard.css';
import Sidebar from './Sidebar';

const FREQUENT = [
  { name: 'Rahul Kumar',  init: 'RK', online: true  },
  { name: 'Priya Sharma', init: 'PS', online: true  },
  { name: 'Amit Verma',   init: 'AV', online: false },
  { name: 'Neha Verma',   init: 'NV', online: true  },
  { name: 'Suresh Patel', init: 'SP', online: false },
];

const CONTACTS = [
  { name: 'Rahul Kumar',  upi: 'rahulkumar@upi',  phone: '+91 98765 43210', init: 'RK', fav: true  },
  { name: 'Priya Sharma', upi: 'priya.sharma@upi', phone: '+91 87654 32109', init: 'PS', fav: true  },
  { name: 'Amit Verma',   upi: 'amitverma@upi',    phone: '+91 76543 21098', init: 'AV', fav: false },
  { name: 'Neha Verma',   upi: 'nehaverma@upi',    phone: '+91 65432 10987', init: 'NV', fav: false },
  { name: 'Suresh Patel', upi: 'suresh.p@upi',     phone: '+91 54321 09876', init: 'SP', fav: false },
  { name: 'Kavya Reddy',  upi: 'kavyareddy@upi',   phone: '+91 43210 98765', init: 'KR', fav: false },
];

const SEND_OPTIONS = [
  { icon: '📷', bg: '#EEF2FF', title: 'Scan QR Code',       sub: 'Scan and pay instantly'         },
  { icon: '📱', bg: '#F0FDF4', title: 'Enter UPI ID',        sub: 'Pay using UPI ID'               },
  { icon: '📞', bg: '#FEF3C7', title: 'Enter Phone Number',  sub: 'Pay using mobile number'        },
  { icon: '🏦', bg: '#FFF5F5', title: 'Bank Transfer',       sub: 'Transfer to bank account'       },
];

const RECENT = [
  { name: 'Rahul Kumar',  init: 'RK', amount: '-₹1,500', time: '2 mins ago',  status: 'completed', credit: false },
  { name: 'Priya Sharma', init: 'PS', amount: '+₹2,850', time: '1 hour ago',  status: 'completed', credit: true  },
  { name: 'Amazon Pay',   init: 'AP', amount: '-₹899',   time: '3 hours ago', status: 'pending',   credit: false },
  { name: 'Jio Recharge', init: 'JR', amount: '-₹349',   time: 'Yesterday',   status: 'completed', credit: false },
  { name: 'Neha Verma',   init: 'NV', amount: '-₹1,250', time: '2 days ago',  status: 'failed',    credit: false },
];

const STATUS_COLORS = { completed: '#22C55E', pending: '#F59E0B', failed: '#EF4444' };
const TABS = ['Contacts', 'UPI ID', 'Phone Number', 'Bank Account'];

export default function SendMoneyPage({ onBack, onLogout, onNavigate }) {
  const [activeTab, setActiveTab]     = useState('Contacts');
  const [search, setSearch]           = useState('');
  const [favs, setFavs]               = useState(CONTACTS.map(c => c.fav));

  const filtered = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.upi.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const toggleFav = (i) => {
    const updated = [...favs];
    updated[i] = !updated[i];
    setFavs(updated);
  };

  return (
    <div className="sm-layout">
      <Sidebar active="send" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="sm-main">
        {/* ── TOPNAV ── */}
        <header className="sm-topnav">
          <div className="sm-topnav-left">
            <button className="sm-back-btn" onClick={onBack}>← Back</button>
            <div className="sm-topnav-title">
              <h2>Send Money</h2>
              <p>Send money instantly to your contacts</p>
            </div>
          </div>
          <div className="sm-search">
            <span>🔍</span>
            <input placeholder="Search contacts, UPI ID, phone number..." />
          </div>
          <div className="sm-topnav-right">
            <button style={{background:'#F3F4F6',border:'none',borderRadius:12,width:44,height:44,fontSize:18,cursor:'pointer'}}>🔔</button>
            <div style={{width:44,height:44,background:'linear-gradient(135deg,#4F46E5,#4338CA)',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontWeight:700,fontSize:16,cursor:'pointer'}}>A</div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <main className="sm-content">

          {/* ── PREMIUM HERO BANNER ── */}
          <div className="hero-banner">
            {/* Background blobs */}
            <div className="hero-blob hero-blob-1" />
            <div className="hero-blob hero-blob-2" />
            <div className="hero-blob hero-blob-3" />

            {/* Left — 3D Phone Illustration */}
            <div className="hero-phone-wrap">
              <div className="hero-phone">
                <div className="hero-phone-screen">
                  <div className="hps-topbar">
                    <span style={{fontSize:10,color:'#6B7280',fontWeight:600}}>Arthik Pay</span>
                    <span style={{fontSize:14}}>💳</span>
                  </div>
                  <div className="hps-balance">₹1,24,560</div>
                  <div className="hps-label">Wallet Balance</div>
                  <div className="hps-row">
                    <div className="hps-action"><span>💸</span><span>Send</span></div>
                    <div className="hps-action"><span>💰</span><span>Receive</span></div>
                    <div className="hps-action"><span>📷</span><span>Scan</span></div>
                  </div>
                  <div className="hps-txn">
                    <div className="hps-txn-row"><span>Rahul Kumar</span><span style={{color:'#EF4444'}}>-₹500</span></div>
                    <div className="hps-txn-row"><span>Priya Sharma</span><span style={{color:'#22C55E'}}>+₹850</span></div>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="hero-float hero-float-upi">UPI ✓</div>
              <div className="hero-float hero-float-wallet">💳 Wallet</div>
              <div className="hero-float hero-float-send">📤 Sent!</div>
            </div>

            {/* Center — Text */}
            <div className="hero-center">
              <div className="hero-badge">⚡ Instant Transfer</div>
              <h1 className="hero-heading">
                Send Money<br />
                <span className="hero-heading-accent">Instantly</span>
              </h1>
              <p className="hero-subtitle">
                Transfer money to anyone using UPI, phone number,<br />
                or bank account securely and instantly.
              </p>
              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-val">10M+</span>
                  <span className="hero-stat-label">Transactions</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat">
                  <span className="hero-stat-val">₹500Cr+</span>
                  <span className="hero-stat-label">Transferred</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat">
                  <span className="hero-stat-val">99.9%</span>
                  <span className="hero-stat-label">Uptime</span>
                </div>
              </div>
            </div>

            {/* Right — How it Works Button + icons */}
            <div className="hero-right">
              <button className="hero-how-btn">
                <span className="hero-play-icon">▶</span>
                How it Works?
              </button>
              <div className="hero-method-cards">
                {[
                  {icon:'📱', label:'UPI',          bg:'#EEF2FF', color:'#4F46E5'},
                  {icon:'📞', label:'Phone',         bg:'#F0FDF4', color:'#16A34A'},
                  {icon:'🏦', label:'Bank',          bg:'#FEF3C7', color:'#D97706'},
                  {icon:'📷', label:'QR Code',       bg:'#FFF5F5', color:'#EF4444'},
                ].map((m,i) => (
                  <div className="hero-method-card" key={i} style={{background: m.bg}}>
                    <span style={{fontSize:20}}>{m.icon}</span>
                    <span style={{fontSize:11, fontWeight:600, color: m.color}}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="sm-grid">

            {/* Left — Contacts */}
            <div className="sm-card">
              {/* Tabs */}
              <div className="sm-tabs">
                {TABS.map(t => (
                  <button
                    key={t}
                    className={`sm-tab${activeTab === t ? ' active' : ''}`}
                    onClick={() => setActiveTab(t)}
                  >{t}</button>
                ))}
              </div>

              {/* Contact Search */}
              <div className="sm-contact-search">
                <div className="sm-contact-search-input">
                  <span>🔍</span>
                  <input
                    placeholder="Search contacts..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <button className="sm-filter-btn">⚙️ Filter</button>
              </div>

              {/* Frequent Contacts */}
              <div className="sm-card-header" style={{marginBottom:12}}>
                <span className="sm-card-title" style={{fontSize:14}}>Frequently Contacted</span>
              </div>
              <div className="sm-freq">
                {FREQUENT.map((f, i) => (
                  <div className="sm-freq-item" key={i}>
                    <div className="sm-freq-avatar-wrap">
                      <div className="sm-freq-avatar">{f.init}</div>
                      {f.online && <span className="sm-online-dot" />}
                    </div>
                    <span className="sm-freq-name">{f.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>

              {/* All Contacts */}
              <div className="sm-card-header">
                <span className="sm-card-title" style={{fontSize:14}}>All Contacts ({filtered.length})</span>
                <span className="sm-card-link">Sort by Name</span>
              </div>
              <div className="sm-contact-list">
                {filtered.map((c, i) => (
                  <div className="sm-contact-row" key={i}>
                    <div className="sm-contact-left">
                      <div className="sm-contact-avatar">{c.init}</div>
                      <div>
                        <div className="sm-contact-name">{c.name}</div>
                        <div className="sm-contact-upi">{c.upi}</div>
                        <div className="sm-contact-phone">{c.phone}</div>
                      </div>
                    </div>
                    <div className="sm-contact-right">
                      <span className="sm-verified" title="Verified">✅</span>
                      <button className="sm-fav-btn" onClick={() => toggleFav(i)}>
                        {favs[i] ? '⭐' : '☆'}
                      </button>
                      <button className="sm-send-btn">Send Money</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="sm-right">

              {/* Send Options */}
              <div className="sm-card">
                <div className="sm-card-header">
                  <span className="sm-card-title">Send Money Options</span>
                </div>
                <div className="sm-options">
                  {SEND_OPTIONS.map((o, i) => (
                    <div className="sm-option" key={i}>
                      <div className="sm-option-left">
                        <div className="sm-option-icon" style={{background: o.bg}}>{o.icon}</div>
                        <div>
                          <div className="sm-option-title">{o.title}</div>
                          <div className="sm-option-sub">{o.sub}</div>
                        </div>
                      </div>
                      <span style={{color:'#9CA3AF'}}>›</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Transfers */}
              <div className="sm-card">
                <div className="sm-card-header">
                  <span className="sm-card-title">Recent Transfers</span>
                  <span className="sm-card-link">View All</span>
                </div>
                <div className="sm-recent-list">
                  {RECENT.map((r, i) => (
                    <div className="sm-recent-item" key={i}>
                      <div className="sm-recent-left">
                        <div className="sm-recent-avatar">{r.init}</div>
                        <div>
                          <div className="sm-recent-name">{r.name}</div>
                          <div className="sm-recent-time">
                            <span className="sm-status-dot" style={{background: STATUS_COLORS[r.status]}} />
                            {r.time}
                          </div>
                        </div>
                      </div>
                      <span className={`sm-recent-amount ${r.credit ? 'credit' : 'debit'}`}>{r.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Card */}
              <div className="sm-security">
                <div className="sm-security-icon">🛡️</div>
                <div className="sm-security-title">100% Secure Transfers</div>
                <div className="sm-security-sub">Protected with bank-grade 256-bit encryption and real-time fraud detection.</div>
              </div>

            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="sm-footer">
          <span>© 2026 Arthik Payment · Version 1.0.0</span>
          <div className="sm-footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
            <a href="#support">Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
