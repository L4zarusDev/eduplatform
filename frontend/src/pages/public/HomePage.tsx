import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesApi } from '../../lib/api';
import type { Course } from '../../types';

export function HomePage() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    coursesApi.getAll().then((response) => setCourses(response.data.data || [])).catch(() => setCourses([]));
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Aprende con estructura</p>
        <h2>Impulsa tu carrera con cursos modernos y seguimiento claro.</h2>
        <p>Gestiona clases, membresías y progreso desde un solo lugar con una experiencia pensada para estudiantes y equipos.</p>
        <div className="cta-row">
          <Link className="primary-button" to="/cursos">Explorar cursos</Link>
          <Link className="ghost-button" to="/login">Crear cuenta</Link>
        </div>
      </div>

      <div className="card-grid">
        {courses.slice(0, 3).map((course) => (
          <article key={course.id} className="info-card">
            <div className="card-badge">{course.isPremium ? 'Premium' : 'Gratis'}</div>
            {course.thumbnail ? <img className="course-cover" src={course.thumbnail} alt={course.title} /> : null}
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <div className="card-meta">
              <span>{course.category?.name}</span>
              <span>{course._count?.lessons ?? 0} lecciones</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
