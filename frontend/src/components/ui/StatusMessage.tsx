interface StatusMessageProps {
  type: 'success' | 'error';
  message: string;
}

export function StatusMessage({ type, message }: StatusMessageProps) {
  if (!message) return null;

  return (
    <div className={`status-banner ${type}`}>
      {message}
    </div>
  );
}
