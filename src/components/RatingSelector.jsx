export default function RatingSelector({ rating, onRatingChange }) {
  return (
    <div className="rating-row">
      {[1, 2, 3, 4, 5].map((value) => (
        <label key={value} className={rating === value ? "rating active" : "rating"}>
          <input
            type="radio"
            name="rating"
            value={value}
            checked={rating === value}
            onChange={() => onRatingChange(value)}
          />
          {value}
        </label>
      ))}
    </div>
  );
}
