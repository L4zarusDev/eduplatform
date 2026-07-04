import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { categoriesApi, coursesApi } from '../../lib/api';
import type { Category, Course, LessonSummary } from '../../types';
import { LessonManager } from './LessonManager';

const emptyForm = {
  title: '',
  slug: '',
  description: '',
  estimatedHours: '',
  categoryId: '',
  isPremium: false,
};

export function CourseFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [thumbnailDragActive, setThumbnailDragActive] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    categoriesApi.getAll().then((response) => setCategories(response.data.data || [])).catch(() => setCategories([]));

    if (!id) return;

    coursesApi.getAdmin().then((response) => {
      const course = (response.data.data || []).find((item: Course) => item.id === id);
      if (course) {
        setForm({
          title: course.title,
          slug: course.slug,
          description: course.description,
          estimatedHours: course.estimatedHours?.toString() ?? '',
          categoryId: course.category.id,
          isPremium: course.isPremium,
        });
        setLessons(course.lessons ?? []);
        setThumbnailPreview(course.thumbnail ?? null);
      }
    }).catch(() => setError('No se pudo cargar el curso.'));
  }, [id]);

  const refreshCourse = async () => {
    if (!id) return;

    try {
      const response = await coursesApi.getAdmin();
      const course = (response.data.data || []).find((item: Course) => item.id === id);

      if (course) {
        setLessons(course.lessons ?? []);
      }
    } catch {
      setError('No se pudo refrescar el curso.');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const title = form.title.trim();
    const slug = form.slug.trim().toLowerCase();
    const description = form.description.trim();
    const categoryId = form.categoryId;
    const estimatedHours = form.estimatedHours
      ? Number(form.estimatedHours)
      : undefined;

    if (title.length < 5) {
      setError('El título debe tener al menos 5 caracteres.');
      return;
    }

    if (!slug || !/^[a-z0-9-]+$/.test(slug) || slug.length < 3) {
      setError('El slug debe tener al menos 3 caracteres y contener solo letras minúsculas, números y guiones.');
      return;
    }

    if (description.length < 20) {
      setError('La descripción debe tener al menos 20 caracteres.');
      return;
    }

    if (!categoryId) {
      setError('Debes seleccionar una categoría.');
      return;
    }

    try {
      const payload = {
        title,
        slug,
        description,
        estimatedHours,
        categoryId,
        isPremium: form.isPremium,
      };

      let courseId = id;

      if (id) {
        await coursesApi.update(id, payload);
        setSuccess('Curso actualizado correctamente.');
      } else {
        const response = await coursesApi.create(payload);
        const createdCourse = response.data?.data;
        if (createdCourse?.id) {
          courseId = createdCourse.id;
        }
        setSuccess('Curso creado correctamente.');
      }

      if (courseId && thumbnailFile) {
        await coursesApi.uploadThumbnail(courseId, thumbnailFile);
        setSuccess('Curso guardado y miniatura subida.');
      }

      if (!id && courseId) {
        setTimeout(() => navigate(`/admin/cursos/${courseId}/editar`), 400);
        return;
      }

      setTimeout(() => navigate('/admin'), 600);
    } catch (error: unknown) {
      const message =
        error && typeof error === 'object' && 'response' in error && (error as any).response
          ? (error as any).response?.data?.message
          : undefined;

      setError(message || 'No fue posible guardar el curso.');
    }
  };

  return (
    <section className="auth-card">
      <h2>{id ? 'Editar curso' : 'Crear curso'}</h2>
      <p>Completa los datos para publicar un nuevo curso.</p>
      <form className="form-stack" onSubmit={handleSubmit}>
        <input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Título" />
        <input required value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} placeholder="Slug" />
        <textarea required rows={5} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Descripción" />
        <input type="number" value={form.estimatedHours} onChange={(event) => setForm({ ...form, estimatedHours: event.target.value })} placeholder="Horas estimadas" />
        <select value={form.categoryId} onChange={(event) => setForm({ ...form, categoryId: event.target.value })} required>
          <option value="">Selecciona una categoría</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <label className="checkbox-row">
          <input type="checkbox" checked={form.isPremium} onChange={(event) => setForm({ ...form, isPremium: event.target.checked })} />
          Curso premium
        </label>
        <div
          className={`drop-zone ${thumbnailDragActive ? 'drag-active' : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setThumbnailDragActive(true);
          }}
          onDragLeave={() => setThumbnailDragActive(false)}
          onDrop={(event) => {
            event.preventDefault();
            setThumbnailDragActive(false);
            const file = event.dataTransfer.files?.[0];
            if (file) {
              setThumbnailFile(file);
              setThumbnailPreview(file.name);
            }
          }}
        >
          <span>{thumbnailPreview ? `Miniatura seleccionada: ${thumbnailPreview}` : 'Arrastra una miniatura o haz clic para seleccionarla'}</span>
          <input
            type="file"
            accept="image/*"
            className="drop-zone-input"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              setThumbnailFile(file);
              setThumbnailPreview(file?.name ?? null);
            }}
          />
        </div>
        {error ? <p className="error-text">{error}</p> : null}
        {success ? <p className="success-text">{success}</p> : null}
        <button className="primary-button" type="submit">Guardar curso</button>
      </form>

      {id ? <LessonManager courseId={id} lessons={lessons} onRefresh={refreshCourse} /> : null}
    </section>
  );
}
