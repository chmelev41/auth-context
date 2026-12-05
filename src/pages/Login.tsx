import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const from = (location.state as { from: string })?.from || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
      navigate(from, { replace: true });
    }
  };

  return (
    <div>
      <h1>Вход</h1>
      <p>Вы пытались открыть страницу: {from}</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Введите имя"
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Войти</button>
      </form>
    </div>
  );
};

export default Login;