export default function ExamInfo({ exam, getStatusColor, getStatusIcon }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-2 md:p-8 mb-6">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {exam.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium">
              Exam ID: {exam.id}
            </span>
            <p className="text-lg">{exam.subject}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span
            className={`px-4 py-2 rounded-full font-semibold capitalize ${getStatusColor(
              exam.status,
            )}`}
          >
            {getStatusIcon(exam.status)}
          </span>
          {exam.isActive && (
            <span className="px-4 py-2 rounded-full font-semibold bg-blue-100 text-blue-800">
              Active
            </span>
          )}
        </div>
      </div>

      {exam.description && (
        <p className="text-gray-700 text-base leading-relaxed mb-8">
          {exam.description}
        </p>
      )}

      {/* Exam Details - Attempts, Start Time, End Time */}
      <div className="border-t border-gray-200 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {exam.allowedAttempts && (
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center">
                <span className="text-xl font-bold text-indigo-600">↻</span>
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">
                  Allowed Attempts
                </p>
                <p className="text-2xl font-bold text-indigo-600">
                  {exam.allowedAttempts}
                </p>
              </div>
            </div>
          )}

          {exam.startTime && (
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center">
                <span className="text-xl font-bold text-green-600">▶</span>
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">
                  Starts
                </p>
                <p className="text-sm font-bold text-green-600">
                  {new Date(exam.startTime).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-xs text-green-600">
                  {new Date(exam.startTime).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          )}

          {exam.endTime && (
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-red-100 to-red-50 flex items-center justify-center">
                <span className="text-xl font-bold text-red-600">⏹</span>
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">
                  Ends
                </p>
                <p className="text-sm font-bold text-red-600">
                  {new Date(exam.endTime).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-xs text-red-600">
                  {new Date(exam.endTime).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
