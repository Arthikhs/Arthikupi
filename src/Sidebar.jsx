import React from 'react';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard',          id: 'dashboard' },
  { icon: '💸', label: 'Send Money',          id: 'send'      },
  { icon: '💰', label: 'Receive Money',       id: 'receive'   },
  { icon: '🏦', label: 'Bank Accounts',       id: 'bank'      },
  { icon: '💳', label: 'Cards',               id: 'cards'     },
  { icon: '📋', label: 'Transaction History', id: 'history'   },
  { icon: '📊', label: 'Analytics',           id: 'analytics' },
  { icon: '🔔', label: 'Notifications',       id: 'notifications' },
  { icon: '⚙️', label: 'Settings',            id: 'settings'  },
  { icon: '🚪', label: 'Logout',              id: 'logout'    },
];

export default function Sidebar({ active, onNavigate, onLogout }) {
  const handleClick = (id) => {
    if (id === 'logout') { onLogout && onLogout(); return; }
    onNavigate && onNavigate(id);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">💳</div>
        <span className="sidebar-logo-text">ARTHIK PAYMENT</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-item${active === item.id ? ' active' : ''}`}
            onClick={() => handleClick(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-invite">
        <div style={{fontSize:32, marginBottom:8}}>🎁</div>
        <div className="invite-title">Invite & Earn</div>
        <div className="invite-sub">Earn ₹50 for every friend you refer</div>
        <button className="invite-btn">Refer Now</button>
      </div>
    </aside>
  );
}
