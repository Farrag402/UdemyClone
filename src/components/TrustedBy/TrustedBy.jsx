import './TrustedBy.css';

const TrustedBy = () => {
  const companies = [
    { name: 'Volkswagen', logo: 'VW' },
    { name: 'Samsung', logo: 'SAMSUNG' },
    { name: 'Cisco', logo: 'CISCO' },
    { name: 'Vimeo', logo: 'vimeo' },
    { name: 'P&G', logo: 'P&G' },
    { name: 'HP', logo: 'HP' },
    { name: 'Citi', logo: 'citi' },
    { name: 'Ericsson', logo: 'ERICSSON' },
  ];

  return (
    <section className="trusted-section">
      <div className="trusted-container">
        <h2 className="trusted-title">Trusted by over 15,000 companies and millions of learners around the world</h2>
        <div className="trusted-logos">
          {companies.map((company, index) => (
            <div key={index} className="company-logo">
              <span>{company.logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
