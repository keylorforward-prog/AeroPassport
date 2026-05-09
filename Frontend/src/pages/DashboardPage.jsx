// =====================================================
// pages/DashboardPage.jsx — Panel principal
// =====================================================
// Ruta protegida: /dashboard
// Muestra tarjetas de resumen con conteos de cada módulo.
// Hace llamadas paralelas con Promise.all para eficiencia.
// =====================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import VueloService from '../services/vueloService';
import ReservaService from '../services/reservaService';
import PasajeService from '../services/pasajeService';
import AerolineaService from '../services/aerolineaService';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Contadores para las tarjetas del dashboard
  const [stats, setStats] = useState({
    vuelos: 0,
    reservas: 0,
    pasajes: 0,
    aerolineas: 0,
  });

  const [loading, setLoading] = useState(true);
  const [vuelos, setVuelos] = useState([]); // últimos vuelos para tabla rápida

  useEffect(() => {
    // Llamadas en paralelo para no esperar una por una
    Promise.all([
      VueloService.getAll(),
      ReservaService.getAll(),
      PasajeService.getAll(),
      AerolineaService.getAll(),
    ])
      .then(([v, r, p, a]) => {
        setStats({
          vuelos:     Array.isArray(v) ? v.length : 0,
          reservas:   Array.isArray(r) ? r.length : 0,
          pasajes:    Array.isArray(p) ? p.length : 0,
          aerolineas: Array.isArray(a) ? a.length : 0,
        });
        // Mostramos los últimos 5 vuelos en la tabla rápida
        setVuelos(Array.isArray(v) ? v.slice(0, 5) : []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Helper para el badge de estado del vuelo
  const badgeClass = (estado) => {
    const map = {
      'Pendiente':  'badge-yellow',
      'En Curso':   'badge-blue',
      'Abordando':  'badge-blue',
      'Atrasado':   'badge-red',
      'Cancelado':  'badge-red',
    };
    return map[estado] ?? 'badge-gray';
  };

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>

          {/* Encabezado */}
          <div className="page-header">
            <div>
              <h1 className="page-title">
                Buenos días, {user?.nombre ?? 'Capitán'} 👋
              </h1>
              <p className="page-subtitle">Panel de control — AeropuertoPro</p>
            </div>
          </div>

          {/* Tarjetas de estadísticas */}
          {loading ? (
            <div className="spinner" />
          ) : (
            <>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '20px',
                marginBottom: '36px',
              }}>
                <StatCard icon="🛫" label="Vuelos activos"   value={stats.vuelos}     color="#3b82f6" onClick={() => navigate('/vuelos')} />
                <StatCard icon="📑" label="Reservas"          value={stats.reservas}   color="#06b6d4" onClick={() => navigate('/reservas')} />
                <StatCard icon="🎟️" label="Pasajes emitidos"  value={stats.pasajes}    color="#10b981" onClick={() => navigate('/pasajes')} />
                <StatCard icon="🏢" label="Aerolíneas"        value={stats.aerolineas} color="#f59e0b" onClick={() => navigate('/aerolineas')} />
              </div>

              {/* Tabla de últimos vuelos */}
              <div className="card">
                <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>
                  🛫 Últimos vuelos registrados
                </h2>
                {vuelos.length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                    No hay vuelos registrados aún.
                  </p>
                ) : (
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
                        </tr>
                      </thead>
                      <tbody>
                        {vuelos.map(v => (
                          <tr key={v.ID_Vuelo} style={{ cursor: 'pointer' }} onClick={() => navigate('/vuelos')}>
                            <td style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>#{v.ID_Vuelo}</td>
                            <td>{v.fecha_vuelo}</td>
                            <td style={{ fontSize: '13px' }}>{new Date(v.salida_programada).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</td>
                            <td style={{ fontSize: '13px' }}>{new Date(v.llegada_programada).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</td>
                            <td><span className={`badge ${badgeClass(v.estado_vuelo)}`}>{v.estado_vuelo}</span></td>
                            <td>${Number(v.preciobase_vuelo).toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
};

// ── Componente interno: tarjeta de estadística ────────
const StatCard = ({ icon, label, value, color, onClick }) => (
  <div
    className="card"
    onClick={onClick}
    style={{ cursor: 'pointer', borderLeft: `3px solid ${color}` }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>{label}</p>
        <p style={{ fontSize: '36px', fontWeight: '700', color }}>{value}</p>
      </div>
      <span style={{ fontSize: '28px' }}>{icon}</span>
    </div>
  </div>
);

export default DashboardPage;
