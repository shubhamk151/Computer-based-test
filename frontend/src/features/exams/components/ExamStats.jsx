import { Clock, BookOpen, Target, CheckCircle } from "lucide-react";

export default function ExamStats({ exam }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Duration */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-3 mb-2">
          <Clock className="text-blue-600" size={24} />
          <span className="text-gray-600 font-medium">Duration</span>
        </div>
        <p className="text-3xl font-bold text-gray-900">{exam.duration || 0}</p>
        <p className="text-sm text-gray-500 mt-1">minutes</p>
      </div>

      {/* Total Marks */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="text-green-600" size={24} />
          <span className="text-gray-600 font-medium">Total Marks</span>
        </div>
        <p className="text-3xl font-bold text-gray-900">
          {exam.totalMarks || 0}
        </p>
      </div>

      {/* Passing Marks */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-3 mb-2">
          <Target className="text-purple-600" size={24} />
          <span className="text-gray-600 font-medium">Passing Marks</span>
        </div>
        <p className="text-3xl font-bold text-gray-900">
          {exam.passingMarks || 0}
        </p>
      </div>

      {/* Questions Count */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle className="text-orange-600" size={24} />
          <span className="text-gray-600 font-medium">Questions</span>
        </div>
        <p className="text-3xl font-bold text-gray-900">
          {exam.questions?.length || 0}
        </p>
      </div>
    </div>
  );
}
