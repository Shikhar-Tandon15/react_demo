import styles from "./FeedbackForm.module.css";
import RatingSelector from "./RatingSelector";

export default function FeedbackForm({
  formData,
  selectedWorkshop,
  onInputChange,
  onRatingChange,
  onSubmit
}) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <input
        className={styles.input}
        type="text"
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={onInputChange}
        required
      />

      <input
        className={styles.input}
        type="text"
        name="rollNumber"
        placeholder="Roll Number"
        value={formData.rollNumber}
        onChange={onInputChange}
        required
      />

      <select
        className={styles.select}
        name="workshopId"
        value={formData.workshopId}
        onChange={onInputChange}
        required
      >
        {selectedWorkshop ? (
          <option value={selectedWorkshop.id}>{selectedWorkshop.title}</option>
        ) : (
          <option value="">Select Workshop</option>
        )}
      </select>

      <textarea
        className={styles.textarea}
        name="comments"
        rows="4"
        placeholder="Write your feedback here"
        value={formData.comments}
        onChange={onInputChange}
        required
      />

      <div>
        <p>Rating</p>
        <RatingSelector rating={Number(formData.rating)} onRatingChange={onRatingChange} />
      </div>

      <button className={styles.button} type="submit">
        Submit Feedback
      </button>
    </form>
  );
}
