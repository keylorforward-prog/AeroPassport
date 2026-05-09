import React, { useState, useEffect } from 'react';
import AsientoService from '../services/asientoService';
import AvionService from '../services/avionService';
import Navbar from '../components/Navbar';
import { Modal } from './VuelosPage'; // Reutilizamos el modal genérico

const CLASES_ASIENTO = ['Económica', 'Primera'];

const AsientosPage = () => {
  const [asientos, setAsientos] = useState([]);
  const [aviones, setAviones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [asientoEditando, setAsientoEditando] = useState(null);

  const formInicial = {
    ID_Avion: '',
    numero_asiento: '',
    clase_asiento: 'Económica',
    disponible_asiento: true
  };
  const [form, setForm] = useState(formInicial);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setLoading(true);
    try {
      const [dataAsientos, dataAviones] = await Promise.all([
        AsientoService.getAll(),
        AvionService.getAll()
      ]);
      setAsientos(Array.isArray(dataAsientos) ? dataAsientos : []);
      setAviones(Array.isArray(dataAviones) ? dataAviones : []);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Error al cargar datos');
    } finally { setLoading(false); }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [e.target.name]: value }));
  };

  const handleEditar = (a) => {
    setAsientoEditando(a);
    setForm({
      ID_Avion: a.ID_Avion,
      numero_asiento: a.numero_asiento,
      clase_asiento: a.clase_asiento,
      disponible_asiento: a.disponible_asiento
    });
    setModalOpen(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este asiento?')) return;
    try {
      await AsientoService.remove(id);
      setAsientos(prev => prev.filter(a => a.ID_Asiento !== id));
    } catch (err) { alert(err.response?.data?.message ?? 'Error al eliminar'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (asientoEditando) await AsientoService.update(asientoEditando.ID_Asiento, form);
      else await AsientoService.create(form);
      await cargar();
      cerrar();
    } catch (err) { alert(err.response?.data?.message ?? 'Error al guardar'); }
  };

  const cerrar = () => { setModalOpen(false); setAsientoEditando(null); setForm(formInicial); };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">💺 Asientos</h1>
              <p className="page-subtitle">Gestión de asientos por avión</p>
            </div>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Nuevo asiento</button>
          </div>

          {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

          {loading ? <div className="spinner" /> : (
             <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Avión</th>
                    <th>Número</th>
                    <th>Clase</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {asientos.length === 0 ? (
                    <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No hay asientos registrados</td></tr>
                  ) : asientos.map(a => (
                    <tr key={a.ID_Asiento}>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>#{a.ID_Asiento}</td>
                      <td>{a.avion ? `Avión #${a.ID_Avion} (${a.avion.modelo_avion})` : `#${a.ID_Avion}`}</td>
                      <td style={{ fontWeight: '600' }}>{a.numero_asiento}</td>
                      <td>{a.clase_asiento}</td>
                      <td>
                        <span className={`badge ${a.disponible_asiento ? 'badge-green' : 'badge-red'}`}>
                          {a.disponible_asiento ? 'Disponible' : 'Ocupado'}
                        </span>
                      </td>
                      <td style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEditar(a)}>✏️</button>
                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => handleEliminar(a.ID_Asiento)}>🗑️</button>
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
        <Modal titulo={asientoEditando ? 'Editar asiento' : 'Nuevo asiento'} onClose={cerrar}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Avión</label>
              <select name="ID_Avion" className="form-input" value={form.ID_Avion} onChange={handleChange} required>
                <option value="">Seleccione un avión...</option>
                {aviones.map(av => (
                  <option key={av.ID_Avion} value={av.ID_Avion}>
                    Avión #{av.ID_Avion} - {av.modelo_avion}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Número de Asiento</label>
                <input name="numero_asiento" type="text" className="form-input" placeholder="Ej: 1A, 12C" value={form.numero_asiento} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Clase</label>
                <select name="clase_asiento" className="form-input" value={form.clase_asiento} onChange={handleChange} required>
                  {CLASES_ASIENTO.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <input 
                name="disponible_asiento" 
                id="disponible_asiento"
                type="checkbox" 
                checked={form.disponible_asiento} 
                onChange={handleChange} 
                style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
              />
              <label htmlFor="disponible_asiento" style={{ fontSize: '14px', fontWeight: '500' }}>Disponible para reservar</label>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '12px' }}>
              <button type="button" className="btn btn-ghost" onClick={cerrar}>Cancelar</button>
              <button type="submit" className="btn btn-primary">{asientoEditando ? 'Guardar' : 'Crear'}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default AsientosPage;
