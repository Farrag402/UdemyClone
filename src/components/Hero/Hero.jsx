import './Hero.css';
import heroImg from '../../assets/hero.jpg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Learn more, spend less — Black Friday Sale from E£279.99</h1>
          <p className="hero-subtitle">
            Sitewide savings on thousands of courses. Ends Nov 28.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
