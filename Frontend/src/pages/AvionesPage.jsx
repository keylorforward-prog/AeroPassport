import React, { useState, useEffect } from 'react';
import AvionService from '../services/avionService';
import AerolineaService from '../services/aerolineaService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage'; // Reutilizamos el modal genérico

const ESTADOS_AVION = ['Disponible', 'Mantenimiento', 'En Revision', 'Atraso'];

const AvionesPage = () => {
  const [aviones, setAviones] = useState([]);
  const [aerolineas, setAerolineas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [avionEditando, setAvionEditando] = useState(null);

  const formInicial = {
    ID_Aerolinea: '',
    modelo_avion: '',
    capacida_economica: '',
    capacidad_primera: '',
    estado_avion: 'Disponible'
  };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const [dataAviones, dataAerolineas] = await Promise.all([
        AvionService.getAll(),
        AerolineaService.getAll()
      ]);
      setAviones(Array.isArray(dataAviones) ? dataAviones : []);
      setAerolineas(Array.isArray(dataAerolineas) ? dataAerolineas : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar datos');
    } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleEditar = (a) => {
    setAvionEditando(a);
    setForm({
      ID_Aerolinea: a.ID_Aerolinea,
      modelo_avion: a.modelo_avion,
      capacida_economica: a.capacida_economica,
      capacidad_primera: a.capacidad_primera,
      estado_avion: a.estado_avion
    });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este avión?')) return;
    try {
      await AvionService.remove(id);
      setAviones(prev => prev.filter(a => a.ID_Avion !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error al eliminar'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (avionEditando) await AvionService.update(avionEditando.ID_Avion, form);
      else await AvionService.create(form);
      await cargar();
      cerrar();
    } catch (err) { alert(err.response?.data?.message ?? 'Error al guardar'); }
  };

  const cerrar = () => { setModalOpen(false); setAvionEditando(null); setForm(formInicial); };

  const badgeClass = (e) => {
    const map = { 'Disponible': 'badge-green', 'Mantenimiento': 'badge-yellow', 'En Revision': 'badge-yellow', 'Atraso': 'badge-red' };
    return map[e] ?? 'badge-gray';
  };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">✈️ Aviones</h1>
              <p className="page-subtitle">Gestión de la flota de aviones</p>
            </div>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Nuevo avión</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
             <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Modelo</th>
                    <th>Aerolínea</th>
                    <th>Clase Económica</th>
                    <th>Primera Clase</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {aviones.length === 0 ? (
                    <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No hay aviones registrados</td></tr>
                  ) : aviones.map(a => (
                    <tr key={a.ID_Avion}>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>#{a.ID_Avion}</td>
                      <td style={{ fontWeight: '500' }}>{a.modelo_avion}</td>
                      <td>{a.aerolinea?.Nombre_Aerolinea || `#${a.ID_Aerolinea}`}</td>
                      <td>{a.capacida_economica} pax</td>
                      <td>{a.capacidad_primera} pax</td>
                      <td><span className={`badge ${badgeClass(a.estado_avion)}`}>{a.estado_avion}</span></td>
                      <td style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(a)}>✏️</button>
                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(a.ID_Avion)}>🗑️</button>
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
        <Modal titulo={avionEditando ? 'Editar avión' : 'Nuevo avión'} onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Aerolínea</label>
              <select name="ID_Aerolinea" className="form-input" value={form.ID_Aerolinea} onChange={handleChange} required>
                <option value="">Seleccione aerolínea...</option>
                {aerolineas.map(ae => (
                  <option key={ae.ID_Aerolinea} value={ae.ID_Aerolinea}>{ae.Nombre_Aerolinea}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Modelo del avión</label>
              <input name="modelo_avion" type="text" className="form-input" placeholder="Ej: Boeing 737" value={form.modelo_avion} onChange={handleChange} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Capacidad Económica</label>
                <input name="capacida_economica" type="number" className="form-input" value={form.capacida_economica} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Capacidad Primera</label>
                <input name="capacidad_primera" type="number" className="form-input" value={form.capacidad_primera} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Estado</label>
              <select name="estado_avion" className="form-input" value={form.estado_avion} onChange={handleChange} required>
                {ESTADOS_AVION.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{avionEditando ? 'Guardar' : 'Crear'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default AvionesPage;
