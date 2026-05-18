import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Check } from "lucide-react";

export default function ExamFormModal({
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
      description: "",
      subject: "",
      duration: "",
      totalMarks: "",
      passingMarks: "",
      status: "draft",
      isActive: true,
      allowedAttempts: 1,
      totalQuestions: 0,
      categoryId: "",
      startTime: "",
      endTime: "",
    },
  });

  // Set initial values when modal opens or exam data changes
  useEffect(() => {
    if (isOpen && editingId && initialData) {
      setValue("title", initialData.title || "");
      setValue("description", initialData.description || "");
      setValue("subject", initialData.subject || "");
      setValue("duration", initialData.duration || "");
      setValue("totalMarks", initialData.totalMarks || "");
      setValue("passingMarks", initialData.passingMarks || "");
      setValue("status", initialData.status || "draft");
      setValue(
        "isActive",
        initialData.isActive !== undefined ? initialData.isActive : true,
      );
      setValue("allowedAttempts", initialData.allowedAttempts || 1);
      setValue("totalQuestions", initialData.totalQuestions || 0);
      setValue("categoryId", initialData.categoryId || "");
      setValue(
        "startTime",
        initialData.startTime
          ? new Date(initialData.startTime).toISOString().slice(0, 16)
          : "",
      );
      setValue(
        "endTime",
        initialData.endTime
          ? new Date(initialData.endTime).toISOString().slice(0, 16)
          : "",
      );
    } else if (isOpen) {
      reset();
    }
  }, [isOpen, editingId, initialData, setValue, reset]);

  const handleFormSubmit_Inner = async (formData) => {
    await onSubmit(formData);
    reset();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-out scale-100 animate-popIn shadow-2xl scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            {editingId ? "Edit Exam" : "Create New Exam"}
          </h2>
          <button
            onClick={onClose}
            disabled={isMutating}
            className="text-gray-500 hover:text-gray-700 disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        <form
          onSubmit={handleFormSubmit(handleFormSubmit_Inner)}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Exam Title *
            </label>
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              disabled={isMutating}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              placeholder="Enter exam title"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject *
            </label>
            <input
              type="text"
              {...register("subject", { required: "Subject is required" })}
              disabled={isMutating}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              placeholder="Enter subject"
            />
            {errors.subject && (
              <p className="text-red-500 text-xs mt-1">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              {...register("description")}
              disabled={isMutating}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              placeholder="Enter exam description"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (minutes) *
              </label>
              <input
                type="number"
                {...register("duration", {
                  required: "Duration is required",
                })}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
                placeholder="60"
              />
              {errors.duration && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.duration.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Marks *
              </label>
              <input
                type="number"
                {...register("totalMarks", {
                  required: "Total marks is required",
                })}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
                placeholder="100"
              />
              {errors.totalMarks && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.totalMarks.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Passing Marks *
            </label>
            <input
              type="number"
              {...register("passingMarks", {
                required: "Passing marks is required",
              })}
              disabled={isMutating}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              placeholder="40"
            />
            {errors.passingMarks && (
              <p className="text-red-500 text-xs mt-1">
                {errors.passingMarks.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Allowed Attempts
              </label>
              <input
                type="number"
                {...register("allowedAttempts")}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
                placeholder="1"
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Questions
              </label>
              <input
                type="number"
                {...register("totalQuestions")}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category ID
            </label>
            <input
              type="number"
              {...register("categoryId")}
              disabled={isMutating}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              placeholder="Category ID (optional)"
              min="1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <input
                type="datetime-local"
                {...register("startTime")}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <input
                type="datetime-local"
                {...register("endTime")}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                {...register("status")}
                disabled={isMutating}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 disabled:opacity-50"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer pb-2">
                <input
                  type="checkbox"
                  {...register("isActive")}
                  disabled={isMutating}
                  className="rounded border-gray-300 disabled:opacity-50"
                />
                <span>Active</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isMutating}
              className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isMutating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Check size={18} />
                  {editingId ? "Update" : "Create"}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isMutating}
              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
