import './CourseCard.css';

const CourseCard = ({ 
  image, 
  title, 
  instructor, 
  rating, 
  ratingCount, 
  price, 
  originalPrice, 
  bestseller 
}) => {
  return (
    <div className="course-card">
      <div className="course-image">
        <img src={image} alt={title} />
        {bestseller && <span className="bestseller-badge">Bestseller</span>}
      </div>
      <div className="course-info">
        <h3 className="course-title">{title}</h3>
        <p className="course-instructor">{instructor}</p>
        <div className="course-rating">
          <span className="rating-number">{rating}</span>
          <div className="stars">
            {[...Array(5)].map((_, index) => (
              <span 
                key={index} 
                className={index < Math.floor(rating) ? 'star filled' : 'star'}
              >
                ★
              </span>
            ))}
          </div>
          <span className="rating-count">({ratingCount.toLocaleString()})</span>
        </div>
        <div className="course-price">
          <span className="current-price">E£{price}</span>
          {originalPrice && (
            <span className="original-price">E£{originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
