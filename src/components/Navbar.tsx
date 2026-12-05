import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    marginRight: '15px',
    textDecoration: isActive ? 'underline' : 'none',
    fontWeight: isActive ? 'bold' : 'normal',
  });

  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      <NavLink to="/" style={linkStyle}>Главная</NavLink>
      <NavLink to="/products" style={linkStyle}>Продукты</NavLink>
      <NavLink to="/profile" style={linkStyle}>Профиль</NavLink>
      
      {user ? (
        <span style={{ marginLeft: '20px' }}>
          Привет, {user.name}! <button onClick={logout}>Выйти</button>
        </span>
      ) : (
        <NavLink to="/login" style={linkStyle}>Вход</NavLink>
      )}
    </nav>
  );
};

export default Navbar;