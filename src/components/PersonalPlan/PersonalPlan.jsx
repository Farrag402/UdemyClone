import './PersonalPlan.css';

const PersonalPlan = () => {
  return (
    <section className="personal-plan">
      <div className="personal-plan-container">
        <div className="plan-content">
          <h2 className="plan-title">Reimagine your career in the AI era</h2>
          <p className="plan-subtitle">
            Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.
          </p>

          <div className="plan-features">
            <div className="feature-row">
              <div className="feature">
                <div className="feature-icon" style={{ backgroundColor: '#a435f0' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 6v6l4 2"></path>
                  </svg>
                </div>
                <span className="feature-text">Learn AI and more</span>
              </div>
              <div className="feature">
                <div className="feature-icon" style={{ backgroundColor: '#5eb894' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <span className="feature-text">Prep for a certification</span>
              </div>
            </div>
            <div className="feature-row">
              <div className="feature">
                <div className="feature-icon" style={{ backgroundColor: '#f4c150' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <span className="feature-text">Practice with AI coaching</span>
              </div>
              <div className="feature">
                <div className="feature-icon" style={{ backgroundColor: '#ec5252' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="m22 12-4-4v3H3v2h15v3z"></path>
                  </svg>
                </div>
                <span className="feature-text">Advance your career</span>
              </div>
            </div>
          </div>

          <button className="plan-btn">Learn more</button>
          <p className="plan-price">Starting at E£204.00/month</p>
        </div>

        <div className="plan-image">
          <img 
            src="/src/assets/personal-plan.webp" 
            alt="Professional learning" 
            className="plan-img"
          />
        </div>
      </div>
    </section>
  );
};

export default PersonalPlan;
