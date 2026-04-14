import { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import PortalHeader from "./components/PortalHeader";
import WorkshopList from "./components/WorkshopList";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackSummary from "./components/FeedbackSummary";
import FooterInfo from "./components/FooterInfo";

const emptyForm = {
  studentName: "",
  rollNumber: "",
  workshopId: "",
  comments: "",
  rating: 5
};

export default function App() {
  const [workshops, setWorkshops] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [submittedFeedback, setSubmittedFeedback] = useState(null);
  const [status, setStatus] = useState("Ready to collect feedback");
  const navigate = useNavigate();

  useEffect(() => {
  const data = [
    { id: 1, title: "React Basics", trainer: "Prof. Mehta" },
    { id: 2, title: "Hooks", trainer: "Prof. Khan" },
    { id: 3, title: "Routing", trainer: "Prof. Sharma" }
  ];

  setWorkshops(data);
  setFormData((prev) => ({
    ...prev,
    workshopId: data[0].id.toString()
  }));
}, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWorkshopSelect = (workshopId) => {
    setFormData((prev) => ({
      ...prev,
      workshopId: workshopId.toString()
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating
    }));
  };

  const handleFeedbackSubmit = async (event) => {
    event.preventDefault();
    setStatus("Submitting feedback...");

    try {
      const handleFeedbackSubmit = (event) => {
  event.preventDefault();

  const workshop = workshops.find(
    (w) => w.id.toString() === formData.workshopId
  );

  const feedback = {
    ...formData,
    workshopName: workshop?.title
  };

  setSubmittedFeedback(feedback);
  setStatus("Feedback submitted successfully");
  navigate("/summary");
};

      const data = await response.json();
      setSubmittedFeedback(data.feedback);
      setStatus(data.message);
      navigate("/summary");
    } catch (error) {
      setStatus("Submission failed");
    }
  };

  const selectedWorkshop = workshops.find(
    (workshop) => workshop.id.toString() === formData.workshopId
  );

  return (
    <div className="app-shell">
      <PortalHeader
        title="Workshop Feedback Portal"
        subtitle="React starter for lab exam practice"
      />

      <nav className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/summary">Summary</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <main className="layout">
              <section className="panel">
                <h2>Available Workshops</h2>
                <WorkshopList
                  workshopData={workshops}
                  selectedWorkshop={formData.workshopId}
                  onWorkshopSelect={handleWorkshopSelect}
                />
              </section>

              <section className="panel">
                <h2>Feedback Form</h2>
                <FeedbackForm
                  formData={formData}
                  selectedWorkshop={selectedWorkshop}
                  onInputChange={handleInputChange}
                  onRatingChange={handleRatingChange}
                  onSubmit={handleFeedbackSubmit}
                />
                <p className="status-text">{status}</p>
              </section>
            </main>
          }
        />

        <Route
          path="/summary"
          element={
            <main className="layout single">
              <section className="panel">
                <FeedbackSummary feedback={submittedFeedback} />
              </section>
            </main>
          }
        />
      </Routes>

      <FooterInfo />
    </div>
  );
}
