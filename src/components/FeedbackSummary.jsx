export default function FeedbackSummary({ feedback }) {
  if (!feedback) {
    return (
      <div>
        <h2>No feedback submitted yet</h2>
        <p>Submit the form to view the summary here.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Submitted Feedback Summary</h2>
      <p><strong>Name:</strong> {feedback.studentName}</p>
      <p><strong>Roll Number:</strong> {feedback.rollNumber}</p>
      <p><strong>Workshop:</strong> {feedback.workshopName}</p>
      <p><strong>Comments:</strong> {feedback.comments}</p>
      <p><strong>Rating:</strong> {feedback.rating}/5</p>
    </div>
  );
}
