import { useEffect, useState } from 'react';
import { categoriesApi } from '../../lib/api';
import type { Category } from '../../types';

interface CategoryFormState {
  name: string;
  description: string;
}

const emptyForm = {
  name: '',
  description: '',
};

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<CategoryFormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadCategories = async () => {
    try {
      const response = await categoriesApi.getAdmin();
      setCategories(response.data.data || []);
    } catch {
      setCategories([]);
    }
  };

  useEffect(() => {
    void loadCategories();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const trimmedName = form.name.trim();
    if (!trimmedName) {
      setError('El nombre es obligatorio.');
      return;
    }

    const payload = {
      name: trimmedName,
      description: form.description.trim() || undefined,
      order: 0,
    };

    try {
      if (editingId) {
        await categoriesApi.update(editingId, {
          name: payload.name,
          description: payload.description,
        });
        setMessage('Categoría actualizada.');
      } else {
        await categoriesApi.create(payload);
        setMessage('Categoría creada.');
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadCategories();
    } catch (error: unknown) {
      const message =
        error && typeof error === 'object' && 'response' in error && error.response
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ((error as any).response?.data?.message as string | undefined)
          : undefined;

      setError(message || 'No fue posible guardar la categoría.');
    }
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description ?? '',
    });
  };

  const handleDelete = async (id: string) => {
    try {
      await categoriesApi.remove(id);
      await loadCategories();
    } catch {
      setError('No fue posible eliminar la categoría.');
    }
  };

  const handleRestore = async (id: string) => {
    try {
      await categoriesApi.restore(id);
      await loadCategories();
    } catch {
      setError('No fue posible restaurar la categoría.');
    }
  };

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Administración</p>
          <h2>Categorías</h2>
        </div>
      </div>

      <div className="card-grid">
        <article className="auth-card">
          <h3>{editingId ? 'Editar categoría' : 'Nueva categoría'}</h3>
          <form className="form-stack" onSubmit={handleSubmit}>
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Nombre"
            />
            <textarea
              rows={4}
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Descripción"
            />
            {error ? <p className="error-text">{error}</p> : null}
            {message ? <p className="success-text">{message}</p> : null}
            <button className="primary-button" type="submit">
              {editingId ? 'Actualizar' : 'Crear'}
            </button>
          </form>
        </article>

        <article className="auth-card">
          <h3>Listado</h3>
          <div className="course-list">
            {categories.map((category) => (
              <div key={category.id} className="course-card">
                <h4>{category.name}</h4>
                <p>{category.description || 'Sin descripción'}</p>
                <div className="cta-row">
                  <button className="secondary-button" type="button" onClick={() => startEdit(category)}>
                    Editar
                  </button>
                  {category.id ? (
                    <button className="ghost-button" type="button" onClick={() => handleDelete(category.id)}>
                      Eliminar
                    </button>
                  ) : null}
                  <button className="ghost-button" type="button" onClick={() => handleRestore(category.id)}>
                    Restaurar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
