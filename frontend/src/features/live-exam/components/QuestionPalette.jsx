export default function QuestionPalette({
  questions,
  currentQuestion,
  setCurrentQuestion,
}) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {questions.map((question, index) => (
        <button
          key={question.id}
          onClick={() => setCurrentQuestion(index)}
          className="border p-2"
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}
