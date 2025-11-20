import { useState } from 'react';
import CourseCard from '../CourseCard/CourseCard';
import './SkillsSection.css';

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('AI');

  const tabs = [
    'Artificial Intelligence (AI)',
    'Python',
    'Microsoft Excel',
    'AI Agents & Agentic AI',
    'Digital Marketing',
    'Amazon AWS'
  ];

  const courses = {
    'AI': [
      {
        image: '/src/assets/generativeAi.webp',
        title: 'The AI Engineer Course 2025: Complete AI Engineer Bootcamp',
        instructor: '365 Careers',
        rating: 4.6,
        ratingCount: 11778,
        price: 309.99,
        originalPrice: 2349.99,
        bestseller: true
      },
      {
        image: '/src/assets/generativeAi.webp',
        title: 'Intro to AI Agents and Agentic AI',
        instructor: '365 Careers',
        rating: 4.4,
        ratingCount: 1806,
        price: 309.99,
        originalPrice: 2349.99,
        bestseller: true
      },
      {
        image: '/src/assets/generativeAi.webp',
        title: 'Artificial Intelligence for Business + ChatGPT Prize [2025]',
        instructor: 'Hadelin de Ponteves, Kirill Eremenko',
        rating: 4.4,
        ratingCount: 4859,
        price: 579.99,
        originalPrice: 2719.99,
        bestseller: false
      },
      {
        image: '/src/assets/generativeAi.webp',
        title: 'Data Science & AI Masters 2025 - From Python To Gen AI',
        instructor: 'Dr. Satyajit Pattnaik, Satyajit Pattnaik',
        rating: 4.5,
        ratingCount: 1623,
        price: 309.99,
        originalPrice: 2349.99,
        bestseller: true
      }
    ]
  };

  return (
    <section className="skills-section">
      <div className="skills-section-container">
        <h2 className="skills-section-title">Skills to transform your career and life</h2>
        <p className="skills-section-subtitle">
          From critical skills to technical topics, Udemy supports your professional development.
        </p>

        <div className="skills-tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`tab ${tab.includes('Artificial Intelligence') && activeTab === 'AI' ? 'active' : ''}`}
              // onClick={() => setActiveTab('AI')}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="skills-courses">
          {courses[activeTab].map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>

        <a href="#" className="show-all-link">
          Show all Artificial Intelligence (AI) courses →
        </a>
      </div>
    </section>
  );
};

export default SkillsSection;
