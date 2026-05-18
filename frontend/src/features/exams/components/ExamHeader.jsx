import { ArrowLeft, Edit, Trash2 } from "lucide-react";

export default function ExamHeader({ exam, onEdit, onDelete, onBack }) {
  return (
    <div className="flex items-center justify-between p-2">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-6"
      >
        <ArrowLeft size={20} />
        <span>Back to Exams</span>
      </button>

      <div className="rounded-lg">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Edit size={18} />
            Edit Exam
          </button>
          <button
            onClick={onDelete}
            className="flex items-center gap-2 px-2 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            <Trash2 size={18} />
            Delete Exam
          </button>
        </div>
      </div>
    </div>
  );
}
