import React, { useState } from 'react';
import NGOList from '../components/NGOList';
import MyApplications from '../components/MyApplications';
import Contracts from '../components/Contracts';
import ConnectWallet from '../components/ConnectWallet';
import Profile from '../components/Profile';

const ApplicantDashboard = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <NGOList />;
      case 'applications': return <MyApplications />;
      case 'contracts': return <Contracts />;
      case 'wallet': return <ConnectWallet />;
      case 'profile': return <Profile />;
      default: return <NGOList />;
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Applicant Dashboard</h1>
      <div className="flex space-x-4 mb-6">
        <button onClick={() => setActiveTab('home')}>Home</button>
        <button onClick={() => setActiveTab('applications')}>My Applications</button>
        <button onClick={() => setActiveTab('contracts')}>Contracts</button>
        <button onClick={() => setActiveTab('wallet')}>Connect Wallet</button>
        <button onClick={() => setActiveTab('profile')}>Profile</button>
      </div>
      <div>{renderTab()}</div>
    </div>
  );
};

export default ApplicantDashboard;