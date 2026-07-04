import { useEffect, useState } from 'react';
import { membershipApi } from '../../lib/api';
import type { MembershipSummary } from '../../types';

export function StudentAreaPage() {
  const [membership, setMembership] = useState<MembershipSummary | null>(null);

  useEffect(() => {
    membershipApi.me().then((response) => setMembership(response.data.data)).catch(() => setMembership(null));
  }, []);

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Tu espacio</p>
          <h2>Mi membresía</h2>
        </div>
      </div>

      <div className="info-card">
        {membership ? (
          <>
            <h3>Estado: {membership.status}</h3>
            <p>Inicio: {membership.startsAt ? new Date(membership.startsAt).toLocaleDateString() : 'Sin fecha'}</p>
            <p>Vence: {membership.expiresAt ? new Date(membership.expiresAt).toLocaleDateString() : 'Sin fecha'}</p>
          </>
        ) : (
          <p>Aún no tienes una membresía activa.</p>
        )}
      </div>
    </section>
  );
}
