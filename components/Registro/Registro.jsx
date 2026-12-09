import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from '../AuthForm.module.css';

function Registro() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await signup(email, password);
      navigate('/');
    } catch (signupError) {
      if (signupError.code === 'auth/email-already-in-use') {
        const quiereLoguearse = window.confirm(
          'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?',
        );
        navigate(quiereLoguearse ? '/login' : '/');
      } else {
        console.error('Error en el registro:', signupError);
        setError('Ocurrió un error al registrar el usuario. Verifica los datos e inténtalo nuevamente.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.container}>
      <form className={styles.form} onSubmit={handleSignup}>
        <h2>Crear una nueva cuenta</h2>
        <div className={styles.field}>
          <label htmlFor="signup-email">Correo electrónico</label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="signup-password">Contraseña</label>
          <input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button className={styles.submit} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
    </section>
  );
}

export default Registro;
