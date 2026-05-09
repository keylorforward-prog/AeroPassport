import React, { useState, useEffect } from 'react';
import UsuarioService from '../services/usuarioService';
import AuthService from '../services/authService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage';

const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [modalOpen, setModalOpen]   = useState(false);

  const formInicial = {
    nombre_usuario: '', apellido_usuario: '', email_usuario: '',
    password: '', telefono_usuario: '', fecha_registro: new Date().toISOString().slice(0, 10)
  };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const data = await UsuarioService.getAll();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar usuarios');
    } finally { setLoading(false); }
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try {
      await UsuarioService.remove(id);
      setUsuarios(prev => prev.filter(u => u.ID_Usuario !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error'); }
  };

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AuthService.register(form);
      await cargar();
      cerrar();
    } catch (err) {
      alert(err.response?.data?.message ?? 'Error al registrar usuario');
    }
  };

  const cerrar = () => { setModalOpen(false); setForm(formInicial); };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">👥 Usuarios</h1>
              <p className="page-subtitle">Gestión de usuarios del sistema</p>
            </div>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Nuevo usuario</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {usuarios.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>No hay usuarios registrados.</p>
              ) : usuarios.map(u => (
                <div key={u.ID_Usuario} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                        {u.nombre_usuario} {u.apellido_usuario}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'var(--color-primary)' }}>{u.email_usuario}</p>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{u.tipo_usuario || 'Pasajero'} · Tel: {u.telefono_usuario || '—'}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                      <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(u.ID_Usuario)}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal titulo="Nuevo usuario" onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input name="nombre_usuario" type="text" className="form-input" value={form.nombre_usuario} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Apellido</label>
                <input name="apellido_usuario" type="text" className="form-input" value={form.apellido_usuario} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Correo Electrónico</label>
              <input name="email_usuario" type="email" className="form-input" placeholder="usuario@vuelos.com" value={form.email_usuario} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input name="password" type="password" className="form-input" placeholder="••••••••" value={form.password} onChange={handleChange} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Teléfono (opcional)</label>
                <input name="telefono_usuario" type="text" className="form-input" value={form.telefono_usuario} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Fecha de Registro</label>
                <input name="fecha_registro" type="date" className="form-input" value={form.fecha_registro} onChange={handleChange} required />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '12px' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Registrar</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default UsuariosPage;
