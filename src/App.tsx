import { useAuth } from './hooks/useAuth';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { mockPatients } from './data/mockData';
import './App.css';

function App() {
  const { user, isAuthenticated, isLoading, login, logout } = useAuth();

  if (!isAuthenticated) {
    return <LoginForm onLogin={login} isLoading={isLoading} />;
  }

  return (
    <Dashboard 
      user={user!} 
      patients={mockPatients} 
      onLogout={logout} 
    />
  );
}

export default App
