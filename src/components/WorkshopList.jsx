export default function WorkshopList({
  workshopData,
  selectedWorkshop,
  onWorkshopSelect
}) {
  return (
    <div className="workshop-grid">
      {workshopData.map((workshop) => {
        const isSelected = selectedWorkshop === workshop.id.toString();
        const cardStyle = {
          border: isSelected ? "2px solid #2563eb" : "1px solid #d1d5db",
          background: isSelected ? "#eff6ff" : "white",
          padding: "1rem",
          borderRadius: "0.9rem",
          cursor: "pointer"
        };

        return (
          <button
            key={workshop.id}
            type="button"
            style={cardStyle}
            className="workshop-card"
            onClick={() => onWorkshopSelect(workshop.id)}
          >
            <strong>{workshop.title}</strong>
            <div>{workshop.trainer}</div>
            {isSelected && <small>Selected</small>}
          </button>
        );
      })}
    </div>
  );
}
