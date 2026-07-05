import React, { useState } from 'react';
import './Dashboard.css';
import Sidebar from './Sidebar';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard',           id: 'dashboard' },
  { icon: '💸', label: 'Send Money',           id: 'send' },
  { icon: '💰', label: 'Receive Money',        id: 'receive' },
  { icon: '🏦', label: 'Bank Accounts',        id: 'bank' },
  { icon: '💳', label: 'Cards',                id: 'cards' },
  { icon: '📋', label: 'Transaction History',  id: 'history' },
  { icon: '📊', label: 'Analytics',            id: 'analytics' },
  { icon: '🔔', label: 'Notifications',        id: 'notifications' },
  { icon: '⚙️', label: 'Settings',             id: 'settings' },
  { icon: '🚪', label: 'Logout',               id: 'logout' },
];

const TRANSACTIONS = [
  { id:1, name:'Rahul Kumar',  sub:'UPI Payment',    avatar:'RK', method:'UPI',           status:'completed', amount:'-₹1,500',  credit:false, date:'04 Jul 2026' },
  { id:2, name:'Priya Sharma', sub:'Bank Transfer',  avatar:'PS', method:'Bank Transfer', status:'completed', amount:'+₹2,850',  credit:true,  date:'03 Jul 2026' },
  { id:3, name:'Amazon Pay',   sub:'Online Shopping',avatar:'AP', method:'UPI',           status:'pending',   amount:'-₹899',    credit:false, date:'03 Jul 2026' },
  { id:4, name:'Jio Recharge', sub:'Mobile Recharge',avatar:'JR', method:'UPI',           status:'completed', amount:'-₹349',    credit:false, date:'02 Jul 2026' },
  { id:5, name:'Neha Verma',   sub:'UPI Payment',    avatar:'NV', method:'UPI',           status:'failed',    amount:'-₹1,250',  credit:false, date:'01 Jul 2026' },
];

const PAYMENT_METHODS = [
  { icon:'💳', name:'Visa Card',      detail:'•••• •••• •••• 4242', extra:'Exp 12/27', primary:true  },
  { icon:'💳', name:'Mastercard',     detail:'•••• •••• •••• 8891', extra:'Exp 09/26', primary:false },
  { icon:'📱', name:'UPI',            detail:'arthik@upi',           extra:'Active',    primary:false },
  { icon:'🏦', name:'HDFC Bank',      detail:'•••• •••• 7823',       extra:'Savings',   primary:false },
];

const NOTIFICATIONS = [
  { icon:'💰', bg:'#DCFCE7', title:'Payment Received',          sub:'₹2,850 received from Priya Sharma', time:'2 mins ago' },
  { icon:'🎁', bg:'#FEF3C7', title:'Cashback Credited',         sub:'₹45 cashback on your last payment',  time:'1 hour ago' },
  { icon:'⚡', bg:'#FEE2E2', title:'Electricity Bill Reminder', sub:'Your bill of ₹1,200 is due tomorrow',time:'3 hours ago' },
  { icon:'🎉', bg:'#EEF2FF', title:'Offer Unlocked',            sub:'Get 10% off on next 3 transactions', time:'Yesterday' },
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const BAR_DATA = [65,80,45,90,70,55,95,60,75,85,50,100];

// Simple Donut Chart
function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 60, cx = 70, cy = 70, stroke = 22;
  const circ = 2 * Math.PI * r;

  return (
    <div className="donut-wrap">
      <svg width="140" height="140" className="donut-svg">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F3F4F6" strokeWidth={stroke} />
        {data.map((d, i) => {
          const dash = (d.value / total) * circ;
          const gap  = circ - dash;
          const el = (
            <circle
              key={i}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              style={{ transform:'rotate(-90deg)', transformOrigin:'center', transition:'all 0.5s' }}
            />
          );
          offset += dash;
          return el;
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">Total</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="11" fill="#6B7280">₹{(total/1000).toFixed(0)}K</text>
      </svg>
      <div className="donut-legend">
        {data.map((d, i) => (
          <div className="legend-item" key={i}>
            <div className="legend-left">
              <div className="legend-dot" style={{ background: d.color }} />
              <span className="legend-label">{d.label}</span>
            </div>
            <span className="legend-val">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard({ onLogout, onNavigate }) {
  const [activeNav, setActiveNav] = useState('dashboard');

  const handleNav = (id) => {
    if (id === 'logout') { onLogout && onLogout(); return; }
    if (id === 'send' || id === 'receive') { onNavigate && onNavigate(id); return; }
    setActiveNav(id);
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const donutData = [
    { label:'Shopping',  value:35, pct:35, color:'#4F46E5' },
    { label:'Bills',     value:25, pct:25, color:'#F59E0B' },
    { label:'Food',      value:20, pct:20, color:'#22C55E' },
    { label:'Transport', value:12, pct:12, color:'#EF4444' },
    { label:'Others',    value:8,  pct:8,  color:'#8B5CF6' },
  ];

  const overviewData = [
    { label:'Expense',     value:45000, pct:47, color:'#EF4444' },
    { label:'Income',      value:95000, pct:100, color:'#22C55E' },
    { label:'Net Savings', value:50000, pct:53, color:'#4F46E5' },
  ];

  return (
    <div className="dash-root">

      <Sidebar active="dashboard" onNavigate={onNavigate} onLogout={onLogout} />

      {/* ── MAIN ── */}
      <div className="dash-main">

        {/* ── TOPNAV ── */}
        <header className="topnav">
          <div className="topnav-left">
            <h2>{greeting} 👋</h2>
            <p>Welcome back, Arthik</p>
          </div>
          <div className="topnav-search">
            <span>🔍</span>
            <input placeholder="Search transactions, users..." />
          </div>
          <div className="topnav-right">
            <button className="notif-btn">
              🔔
              <span className="notif-badge" />
            </button>
            <div className="user-avatar">A</div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <main className="dash-content">

          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="sum-card blue">
              <div className="sum-card-top">
                <div className="sum-card-icon">💳</div>
                <span className="sum-card-badge">Available</span>
              </div>
              <div className="sum-card-amount">₹1,24,560.00</div>
              <div className="sum-card-label">Wallet Balance</div>
              <div className="sum-card-wave">〰</div>
            </div>

            <div className="sum-card red">
              <div className="sum-card-top">
                <div className="sum-card-icon">📉</div>
                <span className="sum-card-badge">↓ 12.5%</span>
              </div>
              <div className="sum-card-amount">₹45,000</div>
              <div className="sum-card-label">Monthly Spending</div>
            </div>

            <div className="sum-card green">
              <div className="sum-card-top">
                <div className="sum-card-icon">📈</div>
                <span className="sum-card-badge">↑ 18.7%</span>
              </div>
              <div className="sum-card-amount">₹95,000</div>
              <div className="sum-card-label">Monthly Income</div>
            </div>

            <div className="sum-card yellow">
              <div className="sum-card-top">
                <div className="sum-card-icon">🎁</div>
                <span className="sum-card-badge">Earned</span>
              </div>
              <div className="sum-card-amount">4,250 pts</div>
              <div className="sum-card-label">Reward Points</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Quick Actions</span>
            </div>
            <div className="quick-actions">
              {[
                {icon:'💸', label:'Send Money'},
                {icon:'💰', label:'Receive Money'},
                {icon:'📷', label:'Scan QR'},
                {icon:'📱', label:'Mobile Recharge'},
                {icon:'🧾', label:'Pay Bills'},
                {icon:'🏦', label:'Bank Transfer'},
              ].map((a, i) => (
                <div className="qa-item" key={i}>
                  <span className="qa-icon">{a.icon}</span>
                  <span className="qa-label">{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions + Monthly Overview */}
          <div className="dash-grid">
            <div className="card">
              <div className="card-header">
                <span className="card-title">Recent Transactions</span>
                <a className="card-link">View All Transactions →</a>
              </div>
              <table className="txn-table">
                <thead>
                  <tr>
                    <th>Recipient</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div className="txn-name-wrap">
                          <div className="txn-avatar">{t.avatar}</div>
                          <div>
                            <div className="txn-name">{t.name}</div>
                            <div className="txn-sub">{t.sub}</div>
                          </div>
                        </div>
                      </td>
                      <td>{t.method}</td>
                      <td><span className={`status-badge ${t.status}`}>{t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
                      <td>{t.date}</td>
                      <td><span className={`txn-amount ${t.credit ? 'credit' : 'debit'}`}>{t.amount}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Monthly Overview */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Monthly Overview</span>
                <span style={{fontSize:12,color:'#6B7280',background:'#F3F4F6',padding:'4px 10px',borderRadius:8}}>July 2026</span>
              </div>
              <DonutChart data={overviewData} />
            </div>
          </div>

          {/* Spending Analytics + Payment Methods + Notifications */}
          <div className="dash-grid-3">

            {/* Bar Chart */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Spending Analytics</span>
                <span style={{fontSize:12,color:'#6B7280'}}>2026</span>
              </div>
              <div className="bar-chart">
                {BAR_DATA.map((v, i) => (
                  <div className="bar-wrap" key={i}>
                    <div
                      className="bar"
                      style={{
                        height: `${v}%`,
                        background: i === 6
                          ? 'linear-gradient(180deg,#4F46E5,#4338CA)'
                          : '#E5E7EB'
                      }}
                      title={`₹${v * 450}`}
                    />
                    <span className="bar-label">{MONTHS[i]}</span>
                  </div>
                ))}
              </div>

              <div style={{marginTop:24}}>
                <div className="card-header" style={{marginBottom:12}}>
                  <span className="card-title" style={{fontSize:14}}>Top Categories</span>
                </div>
                <DonutChart data={donutData} />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Payment Methods</span>
              </div>
              <div className="pm-list">
                {PAYMENT_METHODS.map((pm, i) => (
                  <div className="pm-item" key={i}>
                    <div className="pm-left">
                      <div className="pm-icon">{pm.icon}</div>
                      <div>
                        <div className="pm-name">{pm.name}</div>
                        <div className="pm-detail">{pm.detail} · {pm.extra}</div>
                      </div>
                    </div>
                    {pm.primary && <span className="pm-primary">Primary</span>}
                  </div>
                ))}
              </div>
              <button className="add-pm-btn">+ Add New Payment Method</button>
            </div>

            {/* Notifications */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Notifications</span>
                <a className="card-link">View All</a>
              </div>
              <div className="notif-list">
                {NOTIFICATIONS.map((n, i) => (
                  <div className="notif-item" key={i}>
                    <div className="notif-icon" style={{background: n.bg}}>{n.icon}</div>
                    <div>
                      <div className="notif-text">{n.title}</div>
                      <div className="notif-sub">{n.sub}</div>
                      <div className="notif-time">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>

        {/* ── FOOTER ── */}
        <footer className="dash-footer">
          <span>© 2026 Arthik Payment · Version 1.0.0</span>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
            <a href="#support">Support</a>
          </div>
        </footer>

      </div>
    </div>
  );
}
