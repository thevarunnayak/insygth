import { AuthLayout } from "@/components/common/auth-layout";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to InSyght."
    >
      <LoginForm />
    </AuthLayout>
  );
}