import { useNavigate } from "react-router-dom";
import { ChevronRight, Clock } from "lucide-react";
import { useExams } from "../hooks/useExams";

export default function ExamsPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useExams();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Exams</h1>

      <div className="space-y-4">
        {data?.map((exam) => (
          <div
            key={exam.id}
            onClick={() => navigate(`/admin/exams/${exam.id}`)}
            className="border p-4 rounded-lg cursor-pointer hover:shadow-lg hover:border-blue-400 transition-all bg-white"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="font-semibold text-lg text-gray-900">
                  {exam.title}
                </h2>
                <p className="text-gray-600 text-sm mt-1">{exam.subject}</p>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </div>

            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{exam.duration} Minutes</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
