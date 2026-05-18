import { BookOpen, Users } from "lucide-react";

export default function TabsNavigation({
  activeTab,
  onTabChange,
  isAdmin,
  children,
}) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-6">
      <div className="border-b border-gray-200 flex">
        <button
          onClick={() => onTabChange("questions")}
          className={`flex-1 px-6 py-4 font-medium transition-colors ${
            activeTab === "questions"
              ? "border-b-2 border-blue-600 text-blue-600 bg-blue-50"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <BookOpen size={20} />
            <span>Questions</span>
          </div>
        </button>
        {isAdmin && (
          <button
            onClick={() => onTabChange("enrollments")}
            className={`flex-1 px-6 py-4 font-medium transition-colors ${
              activeTab === "enrollments"
                ? "border-b-2 border-blue-600 text-blue-600 bg-blue-50"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Users size={20} />
              <span>Enrolled Students</span>
            </div>
          </button>
        )}
      </div>

      <div className="p-6">{children}</div>
    </div>
  );
}
