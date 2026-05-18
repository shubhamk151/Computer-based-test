export default function QuestionViewer({ question }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{question.questionText}</h2>

      <div className="space-y-2">
        {question.options.map((option) => (
          <label key={option.id} className="flex gap-2 border p-2">
            <input type="radio" name="option" />
            {option.text}
          </label>
        ))}
      </div>
    </div>
  );
}
