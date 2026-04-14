export default function PortalHeader({ title, subtitle }) {
  const headerStyle = {
    background: "linear-gradient(135deg, #1f2937, #374151)",
    color: "white",
    padding: "1.25rem",
    borderRadius: "1rem",
    marginBottom: "1rem"
  };

  return (
    <header style={headerStyle}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}
