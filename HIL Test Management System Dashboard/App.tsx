import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { UserManagement } from './components/UserManagement';
import { JobScheduling } from './components/JobScheduling';
import { BenchDashboard } from './components/BenchDashboard';
import { SystemMonitoring } from './components/SystemMonitoring';
import { RemoteCommands } from './components/RemoteCommands';
import { FaultAlerts } from './components/FaultAlerts';
import { Settings } from './components/Settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'jobs':
        return <JobScheduling />;
      case 'benches':
        return <BenchDashboard />;
      case 'monitoring':
        return <SystemMonitoring />;
      case 'commands':
        return <RemoteCommands />;
      case 'alerts':
        return <FaultAlerts />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderCurrentPage()}
    </Layout>
  );
}