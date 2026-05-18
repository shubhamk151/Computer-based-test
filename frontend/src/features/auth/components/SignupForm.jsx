import { useForm } from "react-hook-form";
import { useSignup } from "../hooks/useSignup";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";
import { showSuccess, showError } from "../../../utils/toast";

// Navigation mapping for different roles
const ROLE_ROUTES = {
  admin: "/admin",
  "super admin": "/admin",
  student: "/student-dashboard",
};

// Form validation rules
const FORM_RULES = {
  name: { required: "Name is required" },
  email: {
    required: "Email is required",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Invalid email",
    },
  },
  password: {
    required: "Password is required",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters",
    },
  },
  confirmPassword: {
    required: "Please confirm your password",
  },
};

export default function SignupForm() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const { mutate, isPending } = useSignup();

  const onSubmit = (data) => {
    if (data.password !== data.confirmPassword) {
      showError("Passwords do not match");
      return;
    }

    mutate(
      {
        fullName: data.name,
        email: data.email,
        password: data.password,
      },
      {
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
          showSuccess("Signup successful!");

          // Small delay to allow state to update before navigation
          setTimeout(() => navigate(redirectPath), 100);
        },
        onError: (err) => {
          showError(err.response?.data?.message || "Signup failed");
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("name", FORM_RULES.name)}
        placeholder="Full Name"
        className="border p-2 w-full rounded"
      />

      <input
        {...register("email", FORM_RULES.email)}
        placeholder="Email"
        className="border p-2 w-full rounded"
      />

      <input
        {...register("password", FORM_RULES.password)}
        type="password"
        placeholder="Password"
        className="border p-2 w-full rounded"
      />

      <input
        {...register("confirmPassword", FORM_RULES.confirmPassword)}
        type="password"
        placeholder="Confirm Password"
        className="border p-2 w-full rounded"
      />

      <button
        disabled={isPending}
        className="bg-black text-white px-4 py-2 w-full rounded disabled:opacity-50"
      >
        {isPending ? "Signing up..." : "Sign Up"}
      </button>

      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link to="/" className="text-blue-600 hover:underline">
          Login here
        </Link>
      </p>
    </form>
  );
}
