import { useState } from "react";
import Star from "./Star";
import Modal from "./Modal";

const Rating = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  const feedbckMessages = ["Terrible", "Poor", "Fair", "Good", "Excellent"];

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true);
    }
  };

  const closeModal = () => {
    setSubmitted(false);
    setRating(0);
    setHover(0);
  };

  return (
    <div className="rating-container">
      <h2>Rate your Experience</h2>
      <div className="stars">
        {stars.map((star) => (
          <Star
            key={star}
            star={star}
            setRating={setRating}
            setHover={setHover}
            rating={rating}
            hover={hover}
          />
        ))}
      </div>
      {rating > 0 && <p className="feedback">{feedbckMessages[rating - 1]}</p>}
      <button className="submit-btn" onClick={handleSubmit} disabled={!rating}>
        Submit
      </button>
      {/*Modal */}
      <Modal rating={rating} closeModal={closeModal} submitted={submitted} />
    </div>
  );
};

export default Rating;
