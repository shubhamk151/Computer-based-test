import { useState, useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";

export default function QuestionFormModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  initialData = null,
  mode = "create", // 'create' or 'edit'
}) {
  const [formData, setFormData] = useState({
    title: "",
    type: "single_correct",
    marks: 1,
    negativeMarks: 0,
    difficultyLevel: "medium",
  });

  const [options, setOptions] = useState([
    { id: 1, text: "", image_url: "", isCorrect: false },
    { id: 2, text: "", image_url: "", isCorrect: false },
  ]);

  const initializeRef = useRef({ initialData: null, mode: null });

  useEffect(() => {
    if (!isOpen) return;

    const shouldReinitialize =
      initializeRef.current.initialData !== initialData ||
      initializeRef.current.mode !== mode;

    if (!shouldReinitialize) return;

    initializeRef.current = { initialData, mode };

    let newFormData;
    let newOptions;

    if (initialData && mode === "edit") {
      newFormData = {
        title: initialData.title || "",
        type: initialData.type || "single_correct",
        marks: initialData.marks || 1,
        negativeMarks: initialData.negativeMarks || 0,
        difficultyLevel: initialData.difficultyLevel || "medium",
      };

      newOptions = initialData.options?.map((opt, idx) => ({
        id: opt.id || idx + 1,
        text: opt.option_text || opt.text || "",
        image_url: opt.image_url || "",
        isCorrect: opt.isCorrect || false,
      })) || [
        { id: 1, text: "", image_url: "", isCorrect: false },
        { id: 2, text: "", image_url: "", isCorrect: false },
      ];
    } else if (mode === "create") {
      newFormData = {
        title: "",
        type: "single_correct",
        marks: 1,
        negativeMarks: 0,
        difficultyLevel: "medium",
      };

      newOptions = [
        { id: 1, text: "", image_url: "", isCorrect: false },
        { id: 2, text: "", image_url: "", isCorrect: false },
      ];
    }

    setFormData(newFormData);
    setOptions(newOptions);
  }, [initialData, mode, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "marks" || name === "negativeMarks"
          ? parseFloat(value)
          : value,
    }));
  };

  const handleOptionChange = (index, field, value) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    setOptions(newOptions);
  };

  const handleAddOption = () => {
    setOptions([
      ...options,
      {
        id: Math.max(...options.map((o) => o.id || 0)) + 1,
        text: "",
        image_url: "",
        isCorrect: false,
      },
    ]);
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleToggleCorrect = (index) => {
    const newOptions = [...options];
    if (formData.type === "single_correct") {
      newOptions.forEach((opt, i) => {
        opt.isCorrect = i === index;
      });
    } else {
      newOptions[index].isCorrect = !newOptions[index].isCorrect;
    }
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: formData.title,
      type: formData.type,
      marks: formData.marks,
      negativeMarks: formData.negativeMarks,
      difficultyLevel: formData.difficultyLevel,
      options: options.map((opt) => ({
        text: opt.text,
        image_url: opt.image_url?.trim() || null,
        isCorrect: opt.isCorrect,
      })),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {mode === "create" ? "Create Question" : "Edit Question"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question Details */}
            <div className="space-y-4 pb-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Question Details
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Question Title
                </label>
                <textarea
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter the question text"
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="single_correct">Single Correct</option>
                    <option value="multiple_correct">Multiple Correct</option>
                    <option value="true_false">True/False</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Marks
                  </label>
                  <input
                    type="number"
                    name="marks"
                    step="0.5"
                    value={formData.marks}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Negative Marks
                  </label>
                  <input
                    type="number"
                    name="negativeMarks"
                    step="0.5"
                    value={formData.negativeMarks}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Difficulty
                  </label>
                  <select
                    name="difficultyLevel"
                    value={formData.difficultyLevel}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Options</h3>
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
                >
                  + Add Option
                </button>
              </div>

              {options.map((option, optIndex) => (
                <div
                  key={optIndex}
                  className="p-4 border border-gray-200 rounded-lg space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Option {String.fromCharCode(65 + optIndex)}
                    </label>
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(optIndex)}
                      disabled={options.length <= 2}
                      className="px-2 py-1 text-red-600 text-sm hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <textarea
                    placeholder="Option text"
                    value={option.text}
                    onChange={(e) =>
                      handleOptionChange(optIndex, "text", e.target.value)
                    }
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />

                  <input
                    type="text"
                    placeholder="Image URL (optional)"
                    value={option.image_url}
                    onChange={(e) =>
                      handleOptionChange(optIndex, "image_url", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={option.isCorrect}
                      onChange={() => handleToggleCorrect(optIndex)}
                      className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Mark as correct answer
                    </span>
                  </label>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isLoading
                  ? mode === "create"
                    ? "Creating..."
                    : "Updating..."
                  : mode === "create"
                    ? "Create Question"
                    : "Update Question"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
