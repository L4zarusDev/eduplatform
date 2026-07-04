import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../lib/api';
import type { DashboardSummary } from '../../types';

export function AdminPage() {
  const [stats, setStats] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    adminApi
      .dashboard()
      .then((response) => setStats(response.data))
      .catch(() => setStats(null));
  }, []);

  if (!stats) {
    return <p>Cargando panel…</p>;
  }

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Panel</p>
          <h2>Resumen administrativo</h2>
          <p>Controla publicaciones, pagos y contenido desde un único panel.</p>
        </div>
        <div className="cta-row">
          <Link className="primary-button" to="/admin/cursos/nuevo">Crear curso</Link>
          <Link className="ghost-button" to="/admin/categorias">Gestionar categorías</Link>
          <Link className="ghost-button" to="/admin/pagos">Ver pagos</Link>
        </div>
      </div>

      <div className="card-grid">
        {[
          { label: 'Usuarios', value: stats.users, tone: 'primary' },
          { label: 'Categorías', value: stats.categories, tone: 'accent' },
          { label: 'Cursos publicados', value: stats.courses, tone: 'success' },
          { label: 'Cursos en borrador', value: stats.unpublishedCourses, tone: 'warning' },
          { label: 'Lecciones', value: stats.lessons, tone: 'info' },
          { label: 'Pagos pendientes', value: stats.pendingPayments, tone: 'danger' },
          { label: 'Pagos aprobados', value: stats.approvedPayments, tone: 'primary' },
          { label: 'Membresías activas', value: stats.activeMemberships, tone: 'success' },
          { label: 'Membresías pendientes', value: stats.pendingMemberships, tone: 'warning' },
          { label: 'Membresías vencidas', value: stats.expiredMemberships, tone: 'danger' },
        ].map((item) => (
          <article key={item.label} className={`info-card ${item.tone}`}>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
