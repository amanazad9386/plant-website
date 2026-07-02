import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }

      if (isRegister) {
        setIsRegister(false);
        setError('Account created! Please log in.');
      } else {
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        navigate('/products');
      }
    } catch {
      setError('Server error. Is backend running?');
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="logo" className="login-logo" />
        <h2>Paradise Nursery</h2>
        <p className="login-subtitle">{isRegister ? 'Create an account' : 'Welcome back!'}</p>

        {isRegister && (
          <input className="login-input" name="username" placeholder="Username"
            value={form.username} onChange={handleChange} />
        )}
        <input className="login-input" name="email" placeholder="Email"
          value={form.email} onChange={handleChange} type="email" />
        <input className="login-input" name="password" placeholder="Password"
          value={form.password} onChange={handleChange} type="password" />

        {error && <p className="login-error">{error}</p>}

        <button className="login-btn" onClick={handleSubmit}>
          {isRegister ? 'Register' : 'Login'}
        </button>

        <p className="login-toggle">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <span onClick={() => { setIsRegister(!isRegister); setError(''); }}> {isRegister ? 'Login' : 'Register'}</span>
        </p>
      </div>
    </div>
  );
}

export default Login;