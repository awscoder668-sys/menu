export default function NotFound() {
  return (
    <main style={{ padding: "48px 0" }}>
      <div className="container">
        <div className="glass" style={{ borderRadius: 22, padding: 18 }}>
          <div className="h2">404</div>
          <p className="muted" style={{ marginTop: 6 }}>
            Nu am găsit acest meniu. Verifică link-ul (slug-ul locației).
          </p>
        </div>
      </div>
    </main>
  );
}
