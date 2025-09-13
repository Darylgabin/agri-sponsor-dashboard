import React, { useState } from 'react';
import NGOList from './components/NGOList';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <NGOList />;
      case 'applications':
        return <div>My Applications Content</div>;
      case 'contracts':
        return <div>Contracts Content</div>;
      case 'wallet':
        return <div>Connect Wallet Content</div>;
      case 'profile':
        return <div>Profile Content</div>;
      default:
        return <NGOList />;
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#4169e1', // Royal blue
        minHeight: '100vh',
        padding: '20px',
        color: 'black',
      }}
    >
      <h1>Applicant Dashboard</h1>
      <nav style={{ marginBottom: '20px' }}>
        {['home', 'applications', 'contracts', 'wallet', 'profile'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              marginRight: '10px',
              padding: '10px 20px',
              backgroundColor: '#4169e1',
              color: 'black',
              border: '1px solid black',
              cursor: 'pointer',
              borderRadius: '5px',
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace('wallet', 'Connect Wallet')}
          </button>
        ))}
      </nav>
      <div>{renderTabContent()}</div>
    </div>
  );
}

export default App;