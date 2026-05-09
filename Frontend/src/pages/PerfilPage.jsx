// =====================================================
// pages/PerfilPage.jsx — Perfil del usuario autenticado
// =====================================================
// Ruta protegida: /perfil
// Muestra los datos del usuario y permite actualizarlos.
// No expone ni permite cambiar password_usuario desde aquí.
// =====================================================

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import UsuarioService from '../services/usuarioService';
import Navbar from '../components/Navbar';

const PerfilPage = () => {
  const { user } = useAuth();

  const [perfil, setPerfil]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');

  // Estado del formulario — solo campos editables (sin password_usuario)
  const [form, setForm] = useState({
    nombre_usuario: '', apellido_usuario: '',
    email_usuario: '', telefono_usuario: '',
  });

  useEffect(() => {
    if (!user?.id) return;
    // Carga el perfil completo del usuario por su ID
    UsuarioService.getById(user.id)
      .then(data => {
        setPerfil(data);
        setForm({
          nombre_usuario:    data.nombre_usuario    ?? '',
          apellido_usuario:  data.apellido_usuario  ?? '',
          email_usuario:     data.email_usuario     ?? '',
          telefono_usuario:  data.telefono_usuario  ?? '',
        });
      })
      .catch(err => setError(err.response?.data?.message ?? 'Error al cargar perfil'))
      .finally(() => setLoading(false));
  }, [user?.id]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setSuccess('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // PUT /api/usuarios/:id — solo enviamos los campos editables
      await UsuarioService.update(user.id, form);
      setSuccess('¡Perfil actualizado correctamente!');
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al guardar');
    } finally { setSaving(false); }
  };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px', maxWidth: '640px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">👤 Mi perfil</h1>
              <p className="page-subtitle">Gestiona tu información personal</p>
            </div>
          </div>

          {loading ? <div className="spinner" /> : (
            <div className="card">
              {/* Avatar grande */}
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'var(--color-primary)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '28px', fontWeight: '700', color: '#fff',
                  margin: '0 auto 12px',
                }}>
                  {user?.nombre?.charAt(0).toUpperCase()}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  {perfil?.tipo_usuario ?? 'Pasajero'} · Miembro desde {perfil?.fecha_registro}
                </p>
                {/* Roles del usuario */}
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px' }}>
                  {user?.roles?.map(r => (
                    <span key={r.id} className={`badge ${r.id === 1 ? 'badge-yellow' : 'badge-blue'}`}>
                      {r.nombre}
                    </span>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                  <label className="form-label">Correo electrónico</label>
                  <input name="email_usuario" type="email" className="form-input" value={form.email_usuario} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono (opcional)</label>
                  <input name="telefono_usuario" type="text" className="form-input" placeholder="+506 8000-0000" value={form.telefono_usuario} onChange={handleChange} />
                </div>

                {error   && <p className="error-msg">{error}</p>}
                {success && (
                  <p style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--color-success)', padding: '10px 14px', borderRadius: 'var(--radius-md)', fontSize: '14px' }}>
                    {success}
                  </p>
                )}

                <button type="submit" className="btn btn-primary" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
                  {saving ? 'Guardando...' : '💾 Guardar cambios'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PerfilPage;
