import { useState } from "react";

import Timer from "../components/Timer";
import QuestionPalette from "../components/QuestionPalette";
import QuestionViewer from "../components/QuestionViewer";

export default function AttemptExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const questions = [];

  return (
    <div className="grid grid-cols-[300px_1fr] gap-4">
      <div>
        <Timer />

        <QuestionPalette
          questions={questions}
          currentQuestion={currentQuestion}
          setCurrentQuestion={setCurrentQuestion}
        />
      </div>

      <div>
        <QuestionViewer question={questions[currentQuestion]} />
      </div>
    </div>
  );
}
