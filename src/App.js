import React, { useState } from 'react';
import LoginPage from './LoginPage';
import OtpPage from './OtpPage';
import Dashboard from './Dashboard';
import SendMoneyPage from './SendMoneyPage';
import ReceiveMoneyPage from './ReceiveMoneyPage';
import BankAccountsPage from './BankAccountsPage';

function App() {
  const [page, setPage]           = useState('login');
  const [phoneData, setPhoneData] = useState({ phone: '', countryCode: '+91' });

  const goToOtp       = (phone, countryCode) => { setPhoneData({ phone, countryCode }); setPage('otp'); };
  const goToDashboard = () => setPage('dashboard');
  const goToLogin     = () => setPage('login');

  const handleNavigate = (id) => {
    if (id === 'send')      setPage('send');
    if (id === 'receive')   setPage('receive');
    if (id === 'bank')      setPage('bank');
    if (id === 'dashboard') setPage('dashboard');
  };

  if (page === 'send')    return <SendMoneyPage     onBack={goToDashboard} onLogout={goToLogin} onNavigate={handleNavigate} />;
  if (page === 'receive') return <ReceiveMoneyPage  onBack={goToDashboard} onLogout={goToLogin} onNavigate={handleNavigate} />;
  if (page === 'bank')    return <BankAccountsPage  onBack={goToDashboard} onLogout={goToLogin} onNavigate={handleNavigate} />;
  if (page === 'dashboard') return <Dashboard onLogout={goToLogin} onNavigate={handleNavigate} />;
  if (page === 'otp')     return <OtpPage phone={phoneData.phone} countryCode={phoneData.countryCode} onBack={goToLogin} onSuccess={goToDashboard} />;
  return <LoginPage onSuccess={goToOtp} />;
}

export default App;
