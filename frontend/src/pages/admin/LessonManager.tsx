import { useEffect, useState } from 'react';
import { lessonsApi } from '../../lib/api';
import type { LessonSummary } from '../../types';

interface LessonManagerProps {
  courseId: string;
  lessons: LessonSummary[];
  onRefresh: () => Promise<void>;
}

const emptyForm = {
  title: '',
  description: '',
  duration: '',
  order: '1',
  published: false,
  isPreview: false,
};

export function LessonManager({ courseId, lessons, onRefresh }: LessonManagerProps) {
  const [items, setItems] = useState<LessonSummary[]>(lessons);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setItems(lessons);
  }, [lessons]);

  const handleFileSelect = (file: File | null) => {
    setMediaFile(file);
    setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      const payload = {
        title: form.title,
        description: form.description,
        duration: form.duration ? Number(form.duration) : undefined,
        order: Number(form.order || 1),
        published: form.published,
        isPreview: form.isPreview,
      };

      let lessonId = editingId;

      if (editingId) {
        await lessonsApi.update(editingId, payload);
        setMessage('Lección actualizada correctamente.');
      } else {
        const response = await lessonsApi.create(courseId, payload);
        lessonId = response.data?.data?.id;
        setMessage('Lección creada correctamente.');
      }

      if (mediaFile && lessonId) {
        await lessonsApi.uploadMedia(lessonId, mediaFile);
        setMessage((prev) => `${prev} Material subido correctamente.`);
      }

      setForm(emptyForm);
      setEditingId(null);
      setMediaFile(null);
      await onRefresh();
    } catch {
      setError('No fue posible guardar la lección.');
    }
  };

  return (
    <div className="stacked-section">
      <h3>Lecciones del curso</h3>
      <form className="form-stack" onSubmit={handleSubmit}>
        <input
          required
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          placeholder="Título de la lección"
        />
        <textarea
          rows={3}
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          placeholder="Descripción"
        />
        <input
          type="number"
          value={form.duration}
          onChange={(event) => setForm({ ...form, duration: event.target.value })}
          placeholder="Duración (minutos)"
        />
        <input
          type="number"
          value={form.order}
          onChange={(event) => setForm({ ...form, order: event.target.value })}
          placeholder="Orden"
        />
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(event) => setForm({ ...form, published: event.target.checked })}
          />
          Publicar al crear
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.isPreview}
            onChange={(event) => setForm({ ...form, isPreview: event.target.checked })}
          />
          Mostrar como vista previa
        </label>
        <div
          className={`drop-zone ${dragActive ? 'drag-active' : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <span>{mediaFile ? mediaFile.name : 'Arrastra un PDF o video aquí, o haz clic para seleccionar'}</span>
          <input
            type="file"
            accept=".pdf,video/*"
            className="drop-zone-input"
            onChange={(event) => handleFileSelect(event.target.files?.[0] ?? null)}
          />
        </div>
        {mediaFile ? <p className="success-text">Archivo listo: {mediaFile.name}</p> : null}
        {error ? <p className="error-text">{error}</p> : null}
        {message ? <p className="success-text">{message}</p> : null}
        <button className="primary-button" type="submit">{editingId ? 'Guardar cambios' : 'Agregar lección'}</button>
      </form>

      <div className="course-list">
        {items.map((lesson) => (
          <article key={lesson.id} className="course-card">
            <div className="lesson-card-header">
              <div>
                <h4>{lesson.title}</h4>
                <p>{lesson.description || 'Sin descripción'}</p>
              </div>
              <button
                className="ghost-button"
                type="button"
                onClick={() => {
                  setEditingId(lesson.id);
                  setForm({
                    title: lesson.title,
                    description: lesson.description ?? '',
                    duration: lesson.duration?.toString() ?? '',
                    order: lesson.order.toString(),
                    published: lesson.published,
                    isPreview: lesson.isPreview,
                  });
                }}
              >
                Editar
              </button>
            </div>
            <div className="lesson-card-meta">
              <span>Duración: {lesson.duration ?? 0} min</span>
              <span>{lesson.published ? 'Publicado' : 'Borrador'}</span>
            </div>
            <div className="preview-block">
              {lesson.videoUrl ? (
                <video controls src={lesson.videoUrl} className="lesson-media" />
              ) : lesson.pdfUrl ? (
                <iframe src={lesson.pdfUrl} className="lesson-media" title={`PDF ${lesson.title}`} />
              ) : (
                <p className="info-text">Sin material cargado.</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
