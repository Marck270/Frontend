// src/components/auth/Register.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { Dropdown } from 'primereact/dropdown';
import api from '../../config/axios';

const Register = () => {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    tipo: 'comprador'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const tipos = [
    { label: 'Comprador', value: 'comprador' },
    { label: 'Administrador', value: 'admin' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirmarPassword) {
      return setError('Las contraseñas no coinciden');
    }

    setLoading(true);
    
    try {
      const response = await api.post('/api/usuario/registrar', {
        nombre: form.nombre,
        correo: form.correo,
        password: form.password,
        tipo: form.tipo
      });
      
      setSuccess(response.data.msg || 'Registro exitoso. Revisa tu correo para confirmar.');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      setError(error.response?.data?.msg || 'Error en el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-50">
      <div className="w-full md:w-6 lg:w-4">
        <Card className="shadow-3">
          <div className="text-center mb-4">
            <i className="pi pi-user-plus text-5xl text-primary mb-3"></i>
            <h1 className="text-3xl font-bold">Crear Cuenta</h1>
            <p className="text-gray-600 mt-2">Regístrate en la Lonja Veracruzana</p>
          </div>

          {error && <Message severity="error" text={error} className="mb-3" />}
          {success && <Message severity="success" text={success} className="mb-3" />}

          <form onSubmit={handleSubmit}>
            <div className="field mb-4">
              <label htmlFor="nombre" className="block font-medium mb-2">
                Nombre Completo
              </label>
              <InputText
                id="nombre"
                value={form.nombre}
                onChange={(e) => setForm({...form, nombre: e.target.value})}
                className="w-full"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="field mb-4">
              <label htmlFor="correo" className="block font-medium mb-2">
                Correo Electrónico
              </label>
              <InputText
                id="correo"
                value={form.correo}
                onChange={(e) => setForm({...form, correo: e.target.value})}
                className="w-full"
                placeholder="correo@ejemplo.com"
                required
                type="email"
              />
            </div>

            <div className="field mb-4">
              <label htmlFor="tipo" className="block font-medium mb-2">
                Tipo de Usuario
              </label>
              <Dropdown
                id="tipo"
                value={form.tipo}
                onChange={(e) => setForm({...form, tipo: e.value})}
                options={tipos}
                className="w-full"
                placeholder="Selecciona tipo"
              />
            </div>

            <div className="field mb-4">
              <label htmlFor="password" className="block font-medium mb-2">
                Contraseña
              </label>
              <Password
                id="password"
                value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})}
                className="w-full"
                placeholder="Crea una contraseña segura"
                toggleMask
                required
              />
            </div>

            <div className="field mb-4">
              <label htmlFor="confirmarPassword" className="block font-medium mb-2">
                Confirmar Contraseña
              </label>
              <Password
                id="confirmarPassword"
                value={form.confirmarPassword}
                onChange={(e) => setForm({...form, confirmarPassword: e.target.value})}
                className="w-full"
                placeholder="Repite tu contraseña"
                toggleMask
                required
              />
            </div>

            <Button 
              label="Registrarse" 
              icon="pi pi-user-plus"
              type="submit"
              loading={loading}
              className="w-full mb-3"
            />

            <div className="text-center">
              <p className="text-gray-600">
                ¿Ya tienes una cuenta?{' '}
                <Link to="/login" className="text-primary font-medium">
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Register;