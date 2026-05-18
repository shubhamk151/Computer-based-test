import { useForm } from "react-hook-form";
import { useLogin } from "../hooks/useLogin";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";
import { showSuccess, showError } from "../../../utils/toast";

// Navigation mapping for different roles
const ROLE_ROUTES = {
  admin: "/admin",
  "super admin": "/admin",
  student: "/student-dashboard",
};

export default function LoginForm() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const { mutate, isPending } = useLogin();

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (response) => {
        const userRole = response.user?.role;

        if (!userRole) {
          showError("No role found in response");
          return;
        }

        const redirectPath = ROLE_ROUTES[userRole];

        if (!redirectPath) {
          showError(`Unknown role: ${userRole}`);
          return;
        }

        setUser(response.user);
        showSuccess("Login successful!");

        // Small delay to allow state to update before navigation
        setTimeout(() => navigate(redirectPath), 100);
      },
      onError: (error) => {
        showError(error.response?.data?.message || "Login failed");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 w-full rounded"
      />

      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="border p-2 w-full rounded"
      />

      <button
        disabled={isPending}
        className="bg-black text-white px-4 py-2 w-full rounded disabled:opacity-50"
      >
        {isPending ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-sm">
        Don't have an account?{" "}
        <Link to="/signup" className="text-blue-600 hover:underline">
          Sign up here
        </Link>
      </p>
    </form>
  );
}
