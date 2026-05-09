// =====================================================
// pages/VuelosPage.jsx — Listado y gestión de vuelos
// =====================================================
// Ruta protegida: /vuelos
// Todos los usuarios autenticados pueden ver los vuelos.
// Solo Admin puede crear, editar o eliminar.
// =====================================================

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import VueloService from '../services/vueloService';
import Navbar from '../components/Navbar';

// Valores válidos para estado_vuelo (definidos en el modelo del backend)
const ESTADOS_VUELO = ['Pendiente', 'En Curso', 'Atrasado', 'Abordando', 'Cancelado'];

const VuelosPage = () => {
  const { user } = useAuth();
  const esAdmin = user?.roles?.some(r => r.id === 1);

  const [vuelos, setVuelos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Controla si el modal de crear/editar está abierto
  const [modalOpen, setModalOpen] = useState(false);
  // null = modo crear | objeto = modo editar
  const [vueloEditando, setVueloEditando] = useState(null);

  // Estado del formulario con todos los campos del modelo VUELO
  const formInicial = {
    ID_Avion: '',
    ID_Aerolinea: '',
    ID_Aeropuerto_Origen: '',
    ID_Aeropuerto_Destino: '',
    salida_programada: '',
    llegada_programada: '',
    estado_vuelo: 'Pendiente',
    preciobase_vuelo: '',
    fecha_vuelo: '',
  };
  const [form, setForm] = useState(formInicial);

  // Carga la lista de vuelos al montar el componente
  useEffect(() => { cargarVuelos(); }, []);

  const cargarVuelos = async () => {
    setLoading(true);
    try {
      const data = await VueloService.getAll();
      setVuelos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar vuelos');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Abre el modal en modo editar con los datos del vuelo seleccionado
  const handleEditar = (vuelo) => {
    setVueloEditando(vuelo);
    setForm({
      ID_Avion:               vuelo.ID_Avion,
      ID_Aerolinea:           vuelo.ID_Aerolinea,
      ID_Aeropuerto_Origen:   vuelo.ID_Aeropuerto_Origen,
      ID_Aeropuerto_Destino:  vuelo.ID_Aeropuerto_Destino,
      salida_programada:      vuelo.salida_programada?.slice(0, 16) ?? '',
      llegada_programada:     vuelo.llegada_programada?.slice(0, 16) ?? '',
      estado_vuelo:           vuelo.estado_vuelo,
      preciobase_vuelo:       vuelo.preciobase_vuelo,
      fecha_vuelo:            vuelo.fecha_vuelo,
    });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este vuelo? Esta acción no se puede deshacer.')) return;
    try {
      await VueloService.remove(id);
      // Actualiza la lista sin hacer otro GET al backend
      setVuelos(prev => prev.filter(v => v.ID_Vuelo !== id));
    } catch (err) {
      alert(err.response?.data?.message ?? 'Error al eliminar vuelo');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (vueloEditando) {
        // PUT — actualizar vuelo existente
        await VueloService.update(vueloEditando.ID_Vuelo, form);
      } else {
        // POST — crear nuevo vuelo
        await VueloService.create(form);
      }
      // Recarga la lista y cierra el modal
      await cargarVuelos();
      cerrarModal();
    } catch (err) {
      alert(err.response?.data?.message ?? 'Error al guardar vuelo');
    }
  };

  const cerrarModal = () => {
    setModalOpen(false);
    setVueloEditando(null);
    setForm(formInicial);
  };

  // Helper: clase del badge según estado
  const badgeClass = (estado) => {
    const map = { 'Pendiente': 'badge-yellow', 'En Curso': 'badge-blue', 'Abordando': 'badge-blue', 'Atrasado': 'badge-red', 'Cancelado': 'badge-red' };
    return map[estado] ?? 'badge-gray';
  };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>

          <div className="page-header">
            <div>
              <h1 className="page-title">🛫 Vuelos</h1>
              <p className="page-subtitle">Gestión de vuelos programados</p>
            </div>
            {esAdmin && (
              <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
                + Nuevo vuelo
              </button>
            )}
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Salida</th>
                    <th>Llegada</th>
                    <th>Estado</th>
                    <th>Precio base</th>
                    {esAdmin && <th>Acciones</th>}
                  </tr>
                </thead>
                <tbody>
                  {vuelos.length === 0 ? (
                    <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No hay vuelos registrados</td></tr>
                  ) : vuelos.map(v => (
                    <tr key={v.ID_Vuelo}>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>#{v.ID_Vuelo}</td>
                      <td>{v.fecha_vuelo}</td>
                      <td>{new Date(v.salida_programada).toLocaleString('es', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })}</td>
                      <td>{new Date(v.llegada_programada).toLocaleString('es', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })}</td>
                      <td><span className={`badge ${badgeClass(v.estado_vuelo)}`}>{v.estado_vuelo}</span></td>
                      <td>${Number(v.preciobase_vuelo).toFixed(2)}</td>
                      {esAdmin && (
                        <td style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(v)}>✏️ Editar</button>
                          <button className="btn btn-danger"  style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(v.ID_Vuelo)}>🗑️</button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal de crear / editar */}
      {modalOpen && (
        <Modal titulo={vueloEditando ? 'Editar vuelo' : 'Nuevo vuelo'} onClose={cerrarModal}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">ID Avión</label>
                <input name="ID_Avion" type="number" className="form-input" value={form.ID_Avion} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">ID Aerolínea</label>
                <input name="ID_Aerolinea" type="number" className="form-input" value={form.ID_Aerolinea} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Aeropuerto Origen</label>
                <input name="ID_Aeropuerto_Origen" type="number" className="form-input" value={form.ID_Aeropuerto_Origen} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Aeropuerto Destino</label>
                <input name="ID_Aeropuerto_Destino" type="number" className="form-input" value={form.ID_Aeropuerto_Destino} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Salida programada</label>
                <input name="salida_programada" type="datetime-local" className="form-input" value={form.salida_programada} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Llegada programada</label>
                <input name="llegada_programada" type="datetime-local" className="form-input" value={form.llegada_programada} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Fecha de vuelo</label>
                <input name="fecha_vuelo" type="date" className="form-input" value={form.fecha_vuelo} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Precio base (USD)</label>
                <input name="preciobase_vuelo" type="number" step="0.01" className="form-input" value={form.preciobase_vuelo} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Estado del vuelo</label>
              <select name="estado_vuelo" className="form-input" value={form.estado_vuelo} onChange={handleChange}>
                {ESTADOS_VUELO.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrarModal}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{vueloEditando ? 'Guardar cambios' : 'Crear vuelo'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

// ── Componente Modal reutilizable ─────────────────────
const Modal = ({ titulo, onClose, children }) => (
  <div style={{
    position: 'fixed', inset: 0, zIndex: 200,
    background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
  }}>
    <div style={{
      background: 'var(--color-surface)', border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-xl)', padding: '32px', width: '100%', maxWidth: '600px',
      maxHeight: '90vh', overflowY: 'auto',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600' }}>{titulo}</h2>
        <button className="btn btn-ghost" style={{ padding: '6px 10px' }} onClick={onClose}>✕</button>
      </div>
      {children}
    </div>
  </div>
);

export { Modal };
export default VuelosPage;
