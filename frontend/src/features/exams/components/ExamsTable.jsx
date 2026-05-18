import { useNavigate } from "react-router-dom";
import ExamTableSkeleton from "./ExamTableSkeleton";

export default function ExamsTable({ exams, isLoading }) {
  const navigate = useNavigate();
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Title
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Subject
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Duration
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Total Marks
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Passing Marks
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <ExamTableSkeleton />
          ) : exams.length > 0 ? (
            exams.map((exam) => (
              <tr
                key={exam.id}
                className={`border-b hover:bg-gray-50 transition ${
                  exam.id < 0 ? "opacity-60" : ""
                }`}
              >
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => navigate(`/admin/exams/${exam.id}`)}
                    className="text-blue-600 hover:text-blue-800 hover:underline font-medium transition"
                  >
                    {exam.title}
                  </button>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {exam.subject}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {exam.duration} mins
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {exam.totalMarks}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {exam.passingMarks}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      exam.status === "published"
                        ? "bg-green-100 text-green-800"
                        : exam.status === "draft"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {exam.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                No exams found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
