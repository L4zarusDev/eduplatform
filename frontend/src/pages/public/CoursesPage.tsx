import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesApi } from '../../lib/api';
import type { Course } from '../../types';

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    coursesApi.getAll().then((response) => setCourses(response.data.data || [])).catch(() => setCourses([]));
  }, []);

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Catálogo</p>
          <h2>Cursos disponibles</h2>
        </div>
      </div>

      <div className="course-list">
        {courses.map((course) => (
          <article key={course.id} className="course-card">
            <div className="card-badge">{course.isPremium ? 'Premium' : 'Gratis'}</div>
            {course.thumbnail ? <img className="course-cover" src={course.thumbnail} alt={course.title} /> : null}
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <div className="card-meta">
              <span>{course.category?.name}</span>
              <span>{course.creator?.name}</span>
            </div>
            <Link className="secondary-button" to={`/cursos/${course.slug}`}>
              Ver curso
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
