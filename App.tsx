import React from 'react';
import { useAuth } from './context/AppContext';
import Login from './components/Login';
import Layout from './components/Layout';

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-200">
      {user ? <Layout /> : <Login />}
    </div>
  );
};

export default App;