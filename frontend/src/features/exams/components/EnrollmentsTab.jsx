import { Users, Trash } from "lucide-react";

export default function EnrollmentsTab({
  enrollmentsData,
  enrollmentsLoading,
  onUnenroll,
}) {
  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Users size={24} className="text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">
          Enrolled Students ({enrollmentsData?.enrollments?.length || 0})
        </h2>
      </div>

      {enrollmentsLoading ? (
        <div className="flex items-center justify-center py-8">
          <div className="text-gray-600">Loading enrollments...</div>
        </div>
      ) : enrollmentsData?.enrollments?.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Student Name
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Enrolled By
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Enrolled Date
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {enrollmentsData?.enrollments?.map((enrollment) => (
                <tr
                  key={enrollment.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {enrollment.user_id}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {enrollment.User?.fullName || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {enrollment.User?.email || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {enrollment.EnrolledBy?.fullName || "Admin"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(enrollment.createdAt).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      },
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => onUnenroll(enrollment.user_id)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                      title="Unenroll student"
                    >
                      <Trash size={16} />
                      <span className="hidden sm:inline">Unenroll</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8">
          <Users size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600">
            No students enrolled in this exam yet.
          </p>
        </div>
      )}
    </>
  );
}
