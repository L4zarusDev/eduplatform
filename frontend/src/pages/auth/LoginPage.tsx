import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      await login(email, password);
      navigate('/mis-cursos');
    } catch {
      setError('No fue posible iniciar sesión. Revisa tus datos.');
    }
  };

  return (
    <section className="auth-card">
      <h2>Iniciar sesión</h2>
      <p>Accede a tus cursos y membresía.</p>
      <form onSubmit={handleSubmit} className="form-stack">
        <input type="email" placeholder="Correo" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(event) => setPassword(event.target.value)} required />
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-button" type="submit">Ingresar</button>
      </form>
      <p>
        ¿No tienes cuenta? <Link to="/register">Crear cuenta</Link>
      </p>
    </section>
  );
}
