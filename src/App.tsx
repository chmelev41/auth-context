import React from 'react';
import { AuthProvider } from './AuthContext';
import Header from './Header';
import LoginForm from './LoginForm';
import Sidebar from './Sidebar';
import './App.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <div className="App">
        <Header />
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ padding: '20px' }}>
            <h1>Главная страница</h1>
            <LoginForm />
          </main>
        </div>
      </div>
    </AuthProvider>
  );
};

export default App;