import { AuthLayout } from "@/components/common/auth-layout";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start your financial intelligence journey."
    >
      <RegisterForm />
    </AuthLayout>
  );
}