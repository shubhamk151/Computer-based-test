import { NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  HelpCircle,
} from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";

const menuItems = [
  { label: "Dashboard", to: "/admin", icon: <LayoutDashboard size={20} /> },
  { label: "Students", to: "/admin/users", icon: <Users size={20} /> },
  { label: "Exams", to: "/admin/exams", icon: <BookOpen size={20} /> },
  {
    label: "Questions",
    to: "/admin/questions",
    icon: <HelpCircle size={20} />,
  },
  { label: "Settings", to: "/admin/settings", icon: <Settings size={20} /> },
];

export default function Sidebar() {
  const [isCollapsed] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      navigate("/");
    }
  };

  return (
    <div className="h-full w-[220px] shrink-0 border-r overflow-y-auto bg-white transition-all duration-200 flex flex-col">
      <div
        className={
          "p-5 flex items-center gap-2 mb-8 transition-all duration-200"
        }
      >
        <div className="bg-red-600 p-1.5 rounded-lg text-white flex-shrink-0">
          <BookOpen size={24} />
        </div>
        <h1 className="font-bold text-xl tracking-tight whitespace-nowrap">
          NETLEAP
        </h1>
      </div>

      <nav className="flex flex-col flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/admin"}
            title={isCollapsed ? item.label : ""}
            className={({ isActive }) =>
              `flex items-center transition-all text-base duration-200 border-l-4 ${
                isCollapsed ? "justify-center px-4 py-2" : "gap-3 px-6 py-2"
              } ${
                isActive
                  ? "bg-red-50 text-red-600 border-red-600"
                  : "text-gray-400 border-transparent hover:bg-gray-50 hover:text-gray-600"
              }`
            }
          >
            {item.icon}
            {!isCollapsed && <span className="font-sm">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center bg-gray-100 gap-3 px-6 py-4 text-gray-600 hover:text-red-600 hover:bg-gray-100 transition-all border-l-4 border-transparent  font-medium"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
}
