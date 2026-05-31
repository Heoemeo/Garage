// Om-sida — statisk informationssida (tredje routen).
function About() {
  const features = [
    "Bläddra i din bilsamling",
    "Filtrera på drivlina",
    "Lägg till bilar med egen bild",
    "Trimma PI och ta bort bilar",
  ];

  return (
    <div className="page">
      <h1 className="page__title">Om Garage</h1>
      <p className="page__subtitle" style={{ marginBottom: "2rem" }}>
        En liten React + TypeScript-app för att hantera en bilsamling.
      </p>
      <div className="detail">
        <div className="detail__body">
          <h2 className="car-card__title">Funktioner</h2>
          <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem", lineHeight: 2 }}>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
