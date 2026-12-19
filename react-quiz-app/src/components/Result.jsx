export default function Result({ category, questions, answers, onRetry, onHome }) {
  const score = answers.filter((a) => a.correct).length;
  const pct = Math.round((score / questions.length) * 100);
  const message = pct === 100 ? "Perfect score." : pct >= 60 ? "Nice work." : "Keep practising.";

  return (
    <section className="card">
      <p className="muted">{category}</p>
      <h1>{score} / {questions.length}</h1>
      <p className="muted">{pct}% correct. {message}</p>

      <ul className="review">
        {questions.map((q, i) => (
          <li key={i} className={answers[i].correct ? "ok" : "bad"}>
            <strong>{q.q}</strong>
            <span>
              {answers[i].correct
                ? `Your answer: ${q.options[q.answer]}`
                : `You chose ${answers[i].picked === -1 ? "nothing (time ran out)" : q.options[answers[i].picked]}. Correct: ${q.options[q.answer]}`}
            </span>
          </li>
        ))}
      </ul>

      <div className="footer">
        <button onClick={onHome}>Choose another topic</button>
        <button className="primary" onClick={onRetry}>Play again</button>
      </div>
    </section>
  );
}
