import { useState } from "react";
import { quizData } from "./data/questions.js";
import StartScreen from "./components/StartScreen.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export default function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  const start = (cat) => {
    setCategory(cat);
    setQuestions(shuffle(quizData[cat]));
    setScreen("quiz");
  };

  const finish = (result) => {
    setAnswers(result);
    const score = result.filter((a) => a.correct).length;
    const key = `quizzly-best-${category}`;
    if (score > Number(localStorage.getItem(key) || 0)) localStorage.setItem(key, score);
    setScreen("result");
  };

  return (
    <main className="app">
      {screen === "start" && <StartScreen categories={Object.keys(quizData)} onStart={start} />}
      {screen === "quiz" && <Quiz questions={questions} onFinish={finish} />}
      {screen === "result" && (
        <Result
          category={category}
          questions={questions}
          answers={answers}
          onRetry={() => start(category)}
          onHome={() => setScreen("start")}
        />
      )}
    </main>
  );
}
