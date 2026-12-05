import React from 'react';
import { useAuth } from './AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header style={{ padding: '10px', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
      <h2>Мое Приложение</h2>
      {user ? (
        <div>
          <span>Привет, {user.name}!</span>
          <button onClick={logout} style={{ marginLeft: '10px' }}>Выйти</button>
        </div>
      ) : (
        <span>Вы не авторизованы</span>
      )}
    </header>
  );
};

export default Header;