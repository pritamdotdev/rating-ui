const Star = ({ star, setRating, setHover, rating, hover }) => {
  return (
    <span
      key={star}
      onClick={() => setRating(star)}
      onMouseEnter={() => setHover(star)}
      onMouseLeave={() => setHover(0)}
      className={`star ${star <= (rating || hover) ? "active" : ""}`}
    >
      {"\u2605"}
    </span>
  );
};

export default Star;
