import AuthLayout from "../../components/layout/AuthLayout";

function ForgotPassword() {
  return (
    <AuthLayout>
      <h1 className="text-xl font-semibold text-white">
        Forgot password
      </h1>

      <p className="mt-1 text-sm text-gray-400">
        Enter your email and we’ll send you a reset link.
      </p>

      <form className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-400">
            Email
          </label>
          <input
            type="email"
            className="mt-1 w-full rounded-md bg-background border border-border px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-md bg-primary py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
        >
          Send reset link
        </button>
      </form>
    </AuthLayout>
  );
}

export default ForgotPassword;
