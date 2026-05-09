// =====================================================
// pages/AerolineasPage.jsx — Gestión de aerolíneas
// =====================================================
// Ruta protegida (Solo Admin): /aerolineas
// =====================================================

import React, { useState, useEffect } from 'react';
import AerolineaService from '../services/aerolineaService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage';

const AerolineasPage = () => {
  const [aerolineas, setAerolineas] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [modalOpen, setModalOpen]               = useState(false);
  const [aerolineaEditando, setAerolineaEditando] = useState(null);

  // Campos del modelo AEROLINEA:
  // Nombre_Aerolinea (con N mayúscula), codigo_iata, pais_origen
  const formInicial = { Nombre_Aerolinea: '', codigo_iata: '', pais_origen: '' };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const data = await AerolineaService.getAll();
      setAerolineas(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar aerolíneas');
    } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleEditar = (a) => {
    setAerolineaEditando(a);
    // Nombre_Aerolinea — con N mayúscula, así está en el modelo del backend
    setForm({ Nombre_Aerolinea: a.Nombre_Aerolinea, codigo_iata: a.codigo_iata, pais_origen: a.pais_origen ?? '' });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar esta aerolínea?')) return;
    try {
      await AerolineaService.remove(id);
      setAerolineas(prev => prev.filter(a => a.ID_Aerolinea !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (aerolineaEditando) await AerolineaService.update(aerolineaEditando.ID_Aerolinea, form);
      else await AerolineaService.create(form);
      await cargar(); cerrar();
    } catch (err) { alert(err.response?.data?.message ?? 'Error al guardar'); }
  };

  const cerrar = () => { setModalOpen(false); setAerolineaEditando(null); setForm(formInicial); };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">🏢 Aerolíneas</h1>
              <p className="page-subtitle">Gestión de aerolíneas registradas</p>
            </div>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Nueva aerolínea</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {aerolineas.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>No hay aerolíneas registradas.</p>
              ) : aerolineas.map(a => (
                <div key={a.ID_Aerolinea} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      {/* Nombre_Aerolinea — con N mayúscula */}
                      <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>{a.Nombre_Aerolinea}</h3>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--color-primary)' }}>{a.codigo_iata}</p>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{a.pais_origen ?? '—'}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                      <button className="btn btn-ghost"  style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(a)}>✏️</button>
                      <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(a.ID_Aerolinea)}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal titulo={aerolineaEditando ? 'Editar aerolínea' : 'Nueva aerolínea'} onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              {/* Nombre_Aerolinea — con N mayúscula, es el nombre exacto del campo en el backend */}
              <label className="form-label">Nombre de la aerolínea</label>
              <input name="Nombre_Aerolinea" type="text" className="form-input" placeholder="Copa Airlines" value={form.Nombre_Aerolinea} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Código IATA (3 letras)</label>
              <input name="codigo_iata" type="text" maxLength="3" className="form-input" placeholder="CMP" value={form.codigo_iata} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">País de origen</label>
              <input name="pais_origen" type="text" className="form-input" placeholder="Panamá" value={form.pais_origen} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{aerolineaEditando ? 'Guardar' : 'Crear'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default AerolineasPage;
