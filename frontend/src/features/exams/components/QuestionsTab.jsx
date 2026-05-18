import { CheckCircle, Edit, Trash2, Plus } from "lucide-react";

export default function QuestionsTab({
  exam,
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
}) {
  return (
    <>
      {exam.questions && exam.questions.length > 0 ? (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Questions ({exam.questions?.length || 0})
            </h2>
            <button
              onClick={onAddQuestion}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus size={20} />
              Add Question
            </button>
          </div>
          <div className="space-y-6">
            {exam.questions.map((question, index) => (
              <div
                key={question.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                {/* Question Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {question.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium">
                        Type: {question.type}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                        Marks: {question.marks}
                      </span>
                      {question.negativeMarks > 0 && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded font-medium">
                          Negative: {question.negativeMarks}
                        </span>
                      )}
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded font-medium">
                        Difficulty: {question.difficultyLevel}
                      </span>
                    </div>
                  </div>
                  {/* Edit and Delete Buttons */}
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => onEditQuestion(question)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                      title="Edit question"
                    >
                      <Edit size={16} />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      onClick={() => onDeleteQuestion(question.id)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                      title="Delete question"
                    >
                      <Trash2 size={16} />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </div>

                {/* Options */}
                {question.options && question.options.length > 0 && (
                  <div className="ml-12 space-y-3">
                    <p className="text-sm font-semibold text-gray-700 mb-3">
                      Options:
                    </p>
                    {question.options.map((option, optIndex) => (
                      <div
                        key={option.id}
                        className={`flex items-start gap-3 p-3 rounded border-2 transition ${
                          option.isCorrect
                            ? "border-green-300 bg-green-50"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-400 text-xs font-medium text-gray-600 flex-shrink-0 mt-0.5">
                          {String.fromCharCode(65 + optIndex)}
                        </div>
                        <div className="flex-1">
                          {option.image_url ? (
                            <div className="space-y-2">
                              <img
                                src={option.image_url}
                                alt={`Option ${optIndex + 1}`}
                                className="max-w-xs max-h-32 rounded"
                              />
                              <p className="text-gray-700">
                                {option.option_text}
                              </p>
                            </div>
                          ) : (
                            <p className="text-gray-700">
                              {option.option_text}
                            </p>
                          )}
                        </div>
                        {option.isCorrect && (
                          <div className="flex items-center gap-1 text-green-600 font-semibold text-sm flex-shrink-0">
                            <CheckCircle size={16} />
                            <span>Correct</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600 text-lg">
            No questions added to this exam yet.
          </p>
          <button
            onClick={onAddQuestion}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Add Questions
          </button>
        </div>
      )}
    </>
  );
}
