import { Search } from "lucide-react";
import { useAuthStore } from "../store/authStore";

export default function Header() {
  const { user } = useAuthStore();

  const getInitials = (name) => {
    if (!name) return "?";
    return name.charAt(0).toUpperCase();
  };
  const userName = user?.fullName;
  const userRole = user?.role;
  const userInitial = getInitials(userName);

  return (
    <header className="sticky h-16 top-0 z-10 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-8 py-3 h-full">
        {/* Left - Title */}
        <h1 className="text-2xl font-bold text-gray-900">Exam Panel</h1>

        {/* Center - Search Bar */}
        <div className="flex-1 mx-8 max-w-md">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search exams, candidates..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right - User Profile */}
        <div className="flex items-center border-b p gap-3 md:gap-5 rounded-full border border-gray-200 py-1.5 px-2.5 shrink-0">
          <div className="flex items-left gap-2">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-sm">
                {userInitial}
              </span>
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <p className="text-sm font-bold text-gray-800 leading-tight">
                {userName}
              </p>
              <p className="text-[10px] text-center text-gray-500 font-medium">
                {userRole}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
