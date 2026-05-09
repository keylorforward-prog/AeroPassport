// =====================================================
// pages/ReservasPage.jsx — Gestión de reservas
// =====================================================
// Ruta protegida: /reservas
// Todos los usuarios autenticados pueden ver y crear reservas.
// =====================================================

import React, { useState, useEffect } from 'react';
import ReservaService from '../services/reservaService';
import UsuarioService from '../services/usuarioService';
import VueloService from '../services/vueloService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage'; // Reutilizamos el modal genérico

const ESTADOS_RESERVA = ['Confirmada', 'Pendiente', 'Cancelada'];

const ReservasPage = () => {
  const [reservas, setReservas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [vuelos, setVuelos]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [modalOpen, setModalOpen]         = useState(false);
  const [reservaEditando, setReservaEditando] = useState(null);

  const formInicial = {
    ID_Usuario: '', ID_Vuelo: '', fecha_reserva: '',
    estado_reserva: 'Confirmada', precio_total_reser: '', codigo_reserva: '',
  };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const [dataReservas, dataUsuarios, dataVuelos] = await Promise.all([
        ReservaService.getAll(),
        UsuarioService.getAll(),
        VueloService.getAll()
      ]);
      setReservas(Array.isArray(dataReservas) ? dataReservas : []);
      setUsuarios(Array.isArray(dataUsuarios) ? dataUsuarios : []);
      setVuelos(Array.isArray(dataVuelos) ? dataVuelos : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar datos');
    } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleEditar = (r) => {
    setReservaEditando(r);
    setForm({
      ID_Usuario: r.ID_Usuario, ID_Vuelo: r.ID_Vuelo,
      fecha_reserva: r.fecha_reserva?.slice(0, 16) ?? '',
      estado_reserva: r.estado_reserva,
      precio_total_reser: r.precio_total_reser,
      codigo_reserva: r.codigo_reserva,
    });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Cancelar esta reserva?')) return;
    try {
      await ReservaService.remove(id);
      setReservas(prev => prev.filter(r => r.ID_Reserva !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error al eliminar'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (reservaEditando) await ReservaService.update(reservaEditando.ID_Reserva, form);
      else await ReservaService.create(form);
      await cargar();
      cerrar();
    } catch (err) { alert(err.response?.data?.message ?? 'Error al guardar'); }
  };

  const cerrar = () => { setModalOpen(false); setReservaEditando(null); setForm(formInicial); };

  const badgeClass = (e) => ({ 'Confirmada': 'badge-green', 'Pendiente': 'badge-yellow', 'Cancelada': 'badge-red' }[e] ?? 'badge-gray');

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">📑 Reservas</h1>
              <p className="page-subtitle">Historial y gestión de reservas de vuelo</p>
            </div>
            <button className="btn btn-primary" onClick={() => {
              setReservaEditando(null);
              setForm({ ...formInicial, codigo_reserva: 'RES-' + Math.random().toString(36).substr(2, 6).toUpperCase() });
              setModalOpen(true);
            }}>+ Nueva reserva</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Usuario</th>
                    <th>Vuelo</th>
                    <th>Fecha reserva</th>
                    <th>Estado</th>
                    <th>Total</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reservas.length === 0 ? (
                    <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No hay reservas registradas</td></tr>
                  ) : reservas.map(r => (
                    <tr key={r.ID_Reserva}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{r.codigo_reserva}</td>
                      <td>#{r.ID_Usuario}</td>
                      <td>#{r.ID_Vuelo}</td>
                      <td>{new Date(r.fecha_reserva).toLocaleDateString('es')}</td>
                      <td><span className={`badge ${badgeClass(r.estado_reserva)}`}>{r.estado_reserva}</span></td>
                      <td>${Number(r.precio_total_reser).toFixed(2)}</td>
                      <td style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-ghost"  style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(r)}>✏️</button>
                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(r.ID_Reserva)}>🗑️</button>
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
        <Modal titulo={reservaEditando ? 'Editar reserva' : 'Nueva reserva'} onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Usuario</label>
                <select name="ID_Usuario" className="form-input" value={form.ID_Usuario} onChange={handleChange} required>
                  <option value="">Seleccione un usuario...</option>
                  {usuarios.map(u => (
                    <option key={u.ID_Usuario} value={u.ID_Usuario}>
                      {u.nombre_usuario} {u.apellido_usuario} ({u.email_usuario})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Vuelo</label>
                <select name="ID_Vuelo" className="form-input" value={form.ID_Vuelo} onChange={handleChange} required>
                  <option value="">Seleccione un vuelo...</option>
                  {vuelos.map(v => (
                    <option key={v.ID_Vuelo} value={v.ID_Vuelo}>
                      Vuelo #{v.ID_Vuelo} - Fecha: {v.fecha_vuelo} - Destino: {v.aeropuertoDestino?.ciudad_aeropuerto || 'N/A'}, {v.aeropuertoDestino?.pais_aeropuerto || 'N/A'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Fecha de reserva</label>
                <input name="fecha_reserva" type="datetime-local" className="form-input" min={new Date().toISOString().slice(0, 16)} value={form.fecha_reserva} onChange={handleChange} required />
              </div>
              <div className="form-group">
                {/* precio_total_reser — nombre exacto del modelo backend */}
                <label className="form-label">Precio total</label>
                <input name="precio_total_reser" type="number" step="0.01" className="form-input" value={form.precio_total_reser} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Código de reserva</label>
                <input name="codigo_reserva" type="text" className="form-input" placeholder="RES-00123" value={form.codigo_reserva} readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Estado</label>
                <select name="estado_reserva" className="form-input" value={form.estado_reserva} onChange={handleChange}>
                  {ESTADOS_RESERVA.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{reservaEditando ? 'Guardar' : 'Crear'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default ReservasPage;
