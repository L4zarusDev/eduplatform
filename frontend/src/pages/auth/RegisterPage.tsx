import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (name.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    try {
      await register(name.trim(), email.trim(), password);
      navigate('/mis-cursos');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'No fue posible crear la cuenta.';
      setError(message);
    }
  };

  return (
    <section className="auth-card">
      <h2>Crear cuenta</h2>
      <p>Únete para acceder a cursos y contenido premium.</p>
      <form onSubmit={handleSubmit} className="form-stack">
        <input type="text" placeholder="Nombre" value={name} onChange={(event) => setName(event.target.value)} required />
        <input type="email" placeholder="Correo" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(event) => setPassword(event.target.value)} required />
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-button" type="submit">Registrarme</button>
      </form>
      <p>
        ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
      </p>
    </section>
  );
}
