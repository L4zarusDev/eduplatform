import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { coursesApi } from '../../lib/api';
import type { Course } from '../../types';

export function CourseDetailPage() {
  const { slug } = useParams();
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    if (!slug) return;

    coursesApi.getBySlug(slug).then((response) => setCourse(response.data.data)).catch(() => setCourse(null));
  }, [slug]);

  if (!course) {
    return <p>Cargando curso…</p>;
  }

  return (
    <section className="detail-section">
      <div className="detail-header">
        <div>
          <p className="eyebrow">Curso</p>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
        </div>
        <div className="info-card compact">
          {course.thumbnail ? <img className="course-cover" src={course.thumbnail} alt={course.title} /> : null}
          <p>{course.isPremium ? 'Acceso premium' : 'Acceso gratuito'}</p>
          <p>{course.category?.name}</p>
          <p>Por {course.creator?.name}</p>
        </div>
      </div>

      <div className="lesson-list">
        {(course.lessons ?? []).map((lesson) => (
          <article key={lesson.id} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>{lesson.description}</p>
            <span>{lesson.duration ?? 0} min</span>
          </article>
        ))}
      </div>
    </section>
  );
}
