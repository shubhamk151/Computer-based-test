import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Plus, Trash2, Edit } from "lucide-react";
import { useGetExamById } from "../hooks";
import {
  useCreateExamQuestion,
  useDeleteExamQuestion,
  useUpdateExamQuestion,
} from "../hooks";

export default function AddExamQuestionsPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [options, setOptions] = useState([
    { id: 1, text: "", image_url: "", isCorrect: false },
    { id: 2, text: "", image_url: "", isCorrect: false },
  ]);
  const [formData, setFormData] = useState({
    title: "",
    type: "single_correct",
    marks: 1,
    negativeMarks: 0,
    difficultyLevel: "medium",
  });

  const { data: examData, isLoading: examLoading } = useGetExamById(
    parseInt(examId),
  );
  const createMutation = useCreateExamQuestion();
  const deleteMutation = useDeleteExamQuestion();
  const updateMutation = useUpdateExamQuestion();

  const exam = examData?.exam || examData;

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
    } else {
      toast.error("Question must have at least 2 options");
    }
  };

  const handleToggleCorrect = (index) => {
    const newOptions = [...options];
    if (formData.type === "single_correct") {
      // Only one correct answer allowed
      newOptions.forEach((opt, i) => {
        opt.isCorrect = i === index;
      });
    } else {
      // Multiple correct answers allowed
      newOptions[index].isCorrect = !newOptions[index].isCorrect;
    }
    setOptions(newOptions);
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error("Question title is required");
      return false;
    }

    if (options.length < 2) {
      toast.error("Question must have at least 2 options");
      return false;
    }

    if (!options.some((opt) => opt.isCorrect)) {
      toast.error("At least one correct answer is required");
      return false;
    }

    if (options.some((opt) => !opt.text.trim())) {
      toast.error("All options must have text");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const questionPayload = {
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
      };

      await createMutation.mutateAsync({
        examId: parseInt(examId),
        data: questionPayload,
      });

      toast.success("Question added successfully!");

      // Reset form
      setFormData({
        title: "",
        type: "single_correct",
        marks: 1,
        negativeMarks: 0,
        difficultyLevel: "medium",
      });
      setOptions([
        { id: 1, text: "", image_url: "", isCorrect: false },
        { id: 2, text: "", image_url: "", isCorrect: false },
      ]);
    } catch (error) {
      toast.error(error.message || "Failed to add question");
    }
  };

  if (examLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading exam...</div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">Exam not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/admin/exams/${examId}`)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back to Exam</span>
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Add Questions to {exam.title}
          </h1>
          <p className="text-gray-600 mt-2">
            Create and add questions to this exam
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question Details Section */}
            <div className="space-y-4 pb-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Question Details
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Question Title *
                </label>
                <textarea
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter the question text"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="single_correct">Single Correct</option>
                    <option value="multiple_correct">Multiple Correct</option>
                    <option value="true_false">True/False</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level *
                  </label>
                  <select
                    name="difficultyLevel"
                    value={formData.difficultyLevel}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Marks *
                  </label>
                  <input
                    type="number"
                    name="marks"
                    value={formData.marks}
                    onChange={handleInputChange}
                    step="0.5"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Negative Marks
                  </label>
                  <input
                    type="number"
                    name="negativeMarks"
                    value={formData.negativeMarks}
                    onChange={handleInputChange}
                    step="0.5"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Options Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Options *
                </h2>
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Plus size={16} />
                  Add Option
                </button>
              </div>

              <div className="space-y-3">
                {options.map((option, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-200 rounded-lg space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">
                        Option {String.fromCharCode(65 + index)}
                      </label>
                      {options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>

                    <textarea
                      placeholder="Option text"
                      value={option.text}
                      onChange={(e) =>
                        handleOptionChange(index, "text", e.target.value)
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
                        handleOptionChange(index, "image_url", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={option.isCorrect}
                        onChange={() => handleToggleCorrect(index)}
                        className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Mark as correct answer
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(`/admin/exams/${examId}`)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createMutation.isPending ? "Adding..." : "Add Question"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
