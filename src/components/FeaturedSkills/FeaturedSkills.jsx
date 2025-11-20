import { useState } from 'react';
import './FeaturedSkills.css';

const FeaturedSkills = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const skills = [
    {
      image: '/src/assets/generativeAi.webp',
      title: 'Generative AI',
      students: '17M+',
      bgColor: '#c8c5be'
    },
    {
      image: '/src/assets/certifications.webp',
      title: 'IT Certifications',
      students: '14M+',
      bgColor: '#6ba4cc'
    },
    {
      image: '/src/assets/datascience.webp',
      title: 'Data Science',
      students: '8.1M+',
      bgColor: '#e8dadd'
    },
    {
      image: '/src/assets/generativeAi.webp',
      title: 'Web Development',
      students: '12M+',
      bgColor: '#f4e4d0'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % skills.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + skills.length) % skills.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="featured-skills">
      <div className="featured-skills-container">
        <div className="skills-text">
          <h2 className="skills-title">Learn essential career and life skills</h2>
          <p className="skills-subtitle">
            Udemy helps you build in-demand skills fast and advance your career in a changing job market.
          </p>
        </div>

        <div className="skills-carousel">
          <div 
            className="skills-track" 
            style={{ transform: `translateX(-${currentSlide * 33.33}%)` }}
          >
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div 
                  className="skill-image" 
                  style={{ backgroundColor: skill.bgColor }}
                >
                  <img src={skill.image} alt={skill.title} />
                </div>
                <div className="skill-info">
                  <div className="skill-students">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>{skill.students}</span>
                  </div>
                  <h3 className="skill-title">{skill.title}</h3>
                  <button className="skill-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-btn prev" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button className="carousel-btn next" onClick={nextSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <div className="carousel-dots">
            {skills.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSkills;
