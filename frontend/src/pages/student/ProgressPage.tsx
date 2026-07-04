import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesApi } from '../../lib/api';
import type { Course } from '../../types';

export function ProgressPage() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    coursesApi.getAll().then((response) => setCourses(response.data.data || [])).catch(() => setCourses([]));
  }, []);

  return (
    <section className="stacked-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Progreso</p>
          <h2>Tu avance</h2>
        </div>
      </div>

      <div className="course-list">
        {courses.map((course) => (
          <article key={course.id} className="course-card">
            <div className="card-badge">{course.isPremium ? 'Premium' : 'Gratis'}</div>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <div className="progress-row">
              <div className="progress-track">
                <span style={{ width: `${Math.min(100, 45 + (course.id.length % 3) * 15)}%` }} />
              </div>
              <strong>{Math.min(100, 45 + (course.id.length % 3) * 15)}%</strong>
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
