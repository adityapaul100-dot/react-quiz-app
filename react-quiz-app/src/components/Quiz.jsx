import { useEffect, useState } from "react";

const TIME_LIMIT = 20;

export default function Quiz({ questions, onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null); // option index, -1 = timed out
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [answers, setAnswers] = useState([]);

  const current = questions[index];
  const locked = selected !== null;

  // countdown; stops once an answer is locked
  useEffect(() => {
    if (locked) return;
    if (timeLeft === 0) return setSelected(-1);
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, locked]);

  const next = () => {
    const updated = [...answers, { picked: selected, correct: selected === current.answer }];
    if (index + 1 === questions.length) return onFinish(updated);
    setAnswers(updated);
    setIndex(index + 1);
    setSelected(null);
    setTimeLeft(TIME_LIMIT);
  };

  const cls = (i) => {
    if (!locked) return "option";
    if (i === current.answer) return "option correct";
    if (i === selected) return "option wrong";
    return "option dim";
  };

  return (
    <section className="card">
      <div className="meta">
        <span>Question {index + 1} of {questions.length}</span>
        <span className={timeLeft <= 5 && !locked ? "timer urgent" : "timer"}>{timeLeft}s</span>
      </div>
      <div className="bar"><div style={{ width: `${((index + (locked ? 1 : 0)) / questions.length) * 100}%` }} /></div>

      <h2>{current.q}</h2>
      <div className="stack">
        {current.options.map((o, i) => (
          <button key={i} className={cls(i)} disabled={locked} onClick={() => setSelected(i)}>
            {o}
          </button>
        ))}
      </div>

      {locked && (
        <div className="footer">
          <p aria-live="polite">
            {selected === -1 ? "Time's up." : selected === current.answer ? "Correct." : "Not quite."}
          </p>
          <button className="primary" onClick={next}>
            {index + 1 === questions.length ? "See results" : "Next question"}
          </button>
        </div>
      )}
    </section>
  );
}
