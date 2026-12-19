export default function StartScreen({ categories, onStart }) {
  return (
    <section className="card">
      <h1>Quizzly</h1>
      <p className="muted">Pick a topic. You get 20 seconds per question.</p>
      <div className="stack">
        {categories.map((c) => {
          const best = localStorage.getItem(`quizzly-best-${c}`);
          return (
            <button key={c} className="topic" onClick={() => onStart(c)}>
              <span>{c}</span>
              <small>{best !== null ? `Best: ${best}/5` : "Not played yet"}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
