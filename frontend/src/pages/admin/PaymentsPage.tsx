import { useEffect, useState } from 'react';
import { paymentsApi } from '../../lib/api';
import type { Payment } from '../../types';

export function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);

  const loadPayments = async () => {
    try {
      const response = await paymentsApi.all();
      setPayments(response.data.data || []);
    } catch {
      setPayments([]);
    }
  };

  useEffect(() => {
    void loadPayments();
  }, []);

  const handleDecision = async (paymentId: string, action: 'approve' | 'reject') => {
    try {
      if (action === 'approve') {
        await paymentsApi.approve(paymentId);
      } else {
        await paymentsApi.reject(paymentId);
      }
      await loadPayments();
    } catch {
      // no-op
    }
  };

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pagos</p>
          <h2>Revisión de pagos</h2>
        </div>
      </div>

      <div className="course-list">
        {payments.map((payment) => (
          <article key={payment.id} className="course-card">
            <p className="card-badge">{payment.status}</p>
            <h3>{payment.user?.name}</h3>
            <p>Monto: ${payment.amount}</p>
            <p>Meses: {payment.months}</p>
            <p>Referencia: {payment.reference || 'Sin referencia'}</p>
            {payment.status === 'PENDING' ? (
              <div className="cta-row">
                <button className="primary-button" onClick={() => void handleDecision(payment.id, 'approve')}>Aprobar</button>
                <button className="ghost-button" onClick={() => void handleDecision(payment.id, 'reject')}>Rechazar</button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
