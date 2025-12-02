// src/components/auth/Login.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { Divider } from 'primereact/divider';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    
    if (result.success) {
      // Redirigir según rol
      const user = JSON.parse(localStorage.getItem('user'));
      if (user.rol === 'admin') {
        navigate('/admin');
      } else {
        navigate('/lotes');
      }
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-50">
      <div className="w-full md:w-6 lg:w-4">
        <Card className="shadow-3">
          <div className="text-center mb-4">
            <i className="pi pi-fish text-5xl text-primary mb-3"></i>
            <h1 className="text-3xl font-bold">Lonja Veracruzana</h1>
            <p className="text-gray-600 mt-2">Inicia sesión en tu cuenta</p>
          </div>

          {error && (
            <Message 
              severity="error" 
              text={error}
              className="mb-3"
            />
          )}

          <form onSubmit={handleSubmit}>
            <div className="field mb-4">
              <label htmlFor="email" className="block font-medium mb-2">
                Correo Electrónico
              </label>
              <InputText
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
                placeholder="correo@ejemplo.com"
                required
                type="email"
              />
            </div>

            <div className="field mb-4">
              <label htmlFor="password" className="block font-medium mb-2">
                Contraseña
              </label>
              <Password
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                placeholder="Ingresa tu contraseña"
                toggleMask
                feedback={false}
                required
              />
            </div>

            <Button 
              label="Iniciar Sesión" 
              icon="pi pi-sign-in"
              type="submit"
              loading={loading}
              className="w-full mb-3"
            />

            <div className="text-center mb-3">
              <Link to="/recuperar" className="text-primary no-underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <Divider>
              <span className="text-gray-500">O</span>
            </Divider>

            <div className="text-center">
              <p className="text-gray-600">
                ¿No tienes una cuenta?{' '}
                <Link to="/registro" className="text-primary font-medium">
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;