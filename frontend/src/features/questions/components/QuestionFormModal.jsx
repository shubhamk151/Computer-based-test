import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Check } from "lucide-react";

export default function QuestionFormModal({
  isOpen,
  onClose,
  onSubmit,
  editingId,
  isMutating,
  initialData,
}) {
  const {
    register,
    handleSubmit: handleFormSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      topic_id: "",
      type: "single_correct",
      difficulty_level: "medium",
      marks: "1",
      negative_marks: "0",
      explanation: "",
    },
  });

  useEffect(() => {
    if (isOpen && editingId && initialData) {
      setValue("title", initialData.title || "");
      setValue("topic_id", initialData.topic_id || "");
      setValue("type", initialData.type || "single_correct");
      setValue("difficulty_level", initialData.difficulty_level || "medium");
      setValue("marks", initialData.marks?.toString() || "1");
      setValue("negative_marks", initialData.negative_marks?.toString() || "0");
      setValue("explanation", initialData.explanation || "");
    } else if (isOpen) {
      reset();
    }
  }, [isOpen, editingId, initialData, setValue, reset]);

  const handleFormSubmit_Inner = async (formData) => {
    await onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/20 flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-96 overflow-y-auto animate-popIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">
            {editingId ? "Edit Question" : "Create Question"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <form
          onSubmit={handleFormSubmit(handleFormSubmit_Inner)}
          className="p-6 space-y-4"
        >
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Question Title *
            </label>
            <textarea
              {...register("title", {
                required: "Question title is required",
              })}
              placeholder="Enter question title"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
              rows="3"
            />
            {errors.title && (
              <p className="text-red-600 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Topic ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Topic ID *
              </label>
              <input
                type="number"
                {...register("topic_id", {
                  required: "Topic ID is required",
                })}
                placeholder="Enter topic ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              {errors.topic_id && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.topic_id.message}
                </p>
              )}
            </div>

            {/* Question Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Type *
              </label>
              <select
                {...register("type")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="single_correct">Single Correct</option>
                <option value="multiple_correct">Multiple Correct</option>
                <option value="true_false">True/False</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Difficulty Level */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Difficulty *
              </label>
              <select
                {...register("difficulty_level")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Marks */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Marks *
              </label>
              <input
                type="number"
                step="0.5"
                {...register("marks", {
                  required: "Marks is required",
                })}
                placeholder="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              {errors.marks && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.marks.message}
                </p>
              )}
            </div>
          </div>

          {/* Negative Marks */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Negative Marks
            </label>
            <input
              type="number"
              step="0.5"
              {...register("negative_marks")}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Explanation */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Explanation
            </label>
            <textarea
              {...register("explanation")}
              placeholder="Enter question explanation"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
              rows="2"
            />
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isMutating}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              <Check size={18} />
              {editingId ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
