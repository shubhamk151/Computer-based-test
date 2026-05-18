import SignupForm from "../components/SignupForm";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[400px] p-6 border rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Sign Up</h1>

        <SignupForm />
      </div>
    </div>
  );
}
