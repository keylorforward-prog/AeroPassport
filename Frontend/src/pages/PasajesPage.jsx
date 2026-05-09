// =====================================================
// pages/PasajesPage.jsx — Pasajes (Tickets)
// =====================================================
// Ruta protegida: /pasajes
// =====================================================

import React, { useState, useEffect } from 'react';
import PasajeService from '../services/pasajeService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage';

const CLASES = ['Económica', 'Primera'];

const PasajesPage = () => {
  const [pasajes, setPasajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [modalOpen, setModalOpen]         = useState(false);
  const [pasajeEditando, setPasajeEditando] = useState(null);

  // Campos del modelo PASAJE: ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje, precio_pasaje
  const formInicial = { ID_Reserva: '', ID_Asiento: '', ID_Usuario: '', clase_pasaje: 'Económica', precio_pasaje: '' };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const data = await PasajeService.getAll();
      setPasajes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar pasajes');
    } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleEditar = (p) => {
    setPasajeEditando(p);
    setForm({ ID_Reserva: p.ID_Reserva, ID_Asiento: p.ID_Asiento, ID_Usuario: p.ID_Usuario, clase_pasaje: p.clase_pasaje ?? 'Económica', precio_pasaje: p.precio_pasaje ?? '' });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Anular este pasaje?')) return;
    try {
      await PasajeService.remove(id);
      setPasajes(prev => prev.filter(p => p.ID_Pasaje !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (pasajeEditando) await PasajeService.update(pasajeEditando.ID_Pasaje, form);
      else await PasajeService.create(form);
      await cargar(); cerrar();
    } catch (err) { alert(err.response?.data?.message ?? 'Error al guardar'); }
  };

  const cerrar = () => { setModalOpen(false); setPasajeEditando(null); setForm(formInicial); };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">🎟️ Pasajes</h1>
              <p className="page-subtitle">Tickets emitidos por reserva</p>
            </div>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Emitir pasaje</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Reserva</th>
                    <th>Asiento</th>
                    <th>Usuario</th>
                    <th>Clase</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {pasajes.length === 0 ? (
                    <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No hay pasajes emitidos</td></tr>
                  ) : pasajes.map(p => (
                    <tr key={p.ID_Pasaje}>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>#{p.ID_Pasaje}</td>
                      <td>#{p.ID_Reserva}</td>
                      <td>#{p.ID_Asiento}</td>
                      <td>#{p.ID_Usuario}</td>
                      <td>
                        <span className={`badge ${p.clase_pasaje === 'Primera' ? 'badge-yellow' : 'badge-blue'}`}>
                          {p.clase_pasaje ?? '—'}
                        </span>
                      </td>
                      <td>${Number(p.precio_pasaje ?? 0).toFixed(2)}</td>
                      <td style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-ghost"  style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(p)}>✏️</button>
                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(p.ID_Pasaje)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal titulo={pasajeEditando ? 'Editar pasaje' : 'Emitir pasaje'} onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">ID Reserva</label>
                <input name="ID_Reserva" type="number" className="form-input" value={form.ID_Reserva} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">ID Asiento</label>
                <input name="ID_Asiento" type="number" className="form-input" value={form.ID_Asiento} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">ID Usuario</label>
                <input name="ID_Usuario" type="number" className="form-input" value={form.ID_Usuario} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Precio del pasaje</label>
                <input name="precio_pasaje" type="number" step="0.01" className="form-input" value={form.precio_pasaje} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Clase</label>
              <select name="clase_pasaje" className="form-input" value={form.clase_pasaje} onChange={handleChange}>
                {CLASES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{pasajeEditando ? 'Guardar' : 'Emitir'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default PasajesPage;
