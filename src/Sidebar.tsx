import React from 'react';
import { useAuth } from './AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <aside style={{ width: '200px', padding: '10px', background: '#f9f9f9' }}>
      <h3>Боковая панель</h3>
      {user ? (
        <p>ID пользователя: {user.id}</p>
      ) : (
        <p>Войдите, чтобы увидеть данные</p>
      )}
    </aside>
  );
};

export default Sidebar;