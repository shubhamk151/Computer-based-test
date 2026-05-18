import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[400px] p-6 border rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        <LoginForm />
      </div>
    </div>
  );
}
