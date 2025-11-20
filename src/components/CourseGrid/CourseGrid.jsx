import CourseCard from '../CourseCard/CourseCard';
import './CourseGrid.css';

const CourseGrid = ({ title, courses }) => {
  return (
    <section className="course-grid-section">
      <div className="course-grid-container">
        <h2 className="section-title">{title}</h2>
        <div className="course-grid">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseGrid;
