import { useEffect, useState } from 'react';
import { membershipApi, paymentsApi } from '../../lib/api';
import type { MembershipSummary, Payment } from '../../types';

export function MembershipPage() {
  const [membership, setMembership] = useState<MembershipSummary | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [amount, setAmount] = useState('');
  const [months, setMonths] = useState('1');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [membershipResponse, paymentsResponse] = await Promise.all([
        membershipApi.me(),
        paymentsApi.me(),
      ]);
      setMembership(membershipResponse.data.data);
      setPayments(paymentsResponse.data.data || []);
    } catch {
      setMembership(null);
      setPayments([]);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      await paymentsApi.create({
        amount: Number(amount),
        months: Number(months),
        reference,
      });
      setMessage('Pago enviado correctamente. Espera revisión del administrador.');
      setAmount('');
      setMonths('1');
      setReference('');
      await loadData();
    } catch {
      setError('No fue posible registrar el pago.');
    }
  };

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Membresía</p>
          <h2>Gestiona tu acceso premium</h2>
        </div>
      </div>

      <div className="card-grid">
        <article className="info-card">
          <h3>Estado actual</h3>
          <p>{membership ? membership.status : 'Sin membresía'}</p>
          <p>Vence: {membership?.expiresAt ? new Date(membership.expiresAt).toLocaleDateString() : 'Sin fecha'}</p>
        </article>
        <article className="auth-card">
          <h3>Enviar comprobante</h3>
          <form className="form-stack" onSubmit={handleSubmit}>
            <input type="number" min="1" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Monto" required />
            <input type="number" min="1" max="12" value={months} onChange={(event) => setMonths(event.target.value)} placeholder="Meses" required />
            <input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="Referencia" />
            {error ? <p className="error-text">{error}</p> : null}
            {message ? <p className="success-text">{message}</p> : null}
            <button className="primary-button" type="submit">Enviar pago</button>
          </form>
        </article>
      </div>

      <div className="stacked-section">
        <h3>Historial de pagos</h3>
        <div className="course-list">
          {payments.map((payment) => (
            <article key={payment.id} className="course-card">
              <p className="card-badge">{payment.status}</p>
              <h4>Monto: ${payment.amount}</h4>
              <p>Meses: {payment.months}</p>
              <p>Referencia: {payment.reference || 'Sin referencia'}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
