import { FileText, ShieldCheck, Sparkles } from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08090A]">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Left Glow */}
        <div className="absolute -left-40 top-0 h-[700px] w-[700px] rounded-full bg-emerald-500/10 blur-[180px]" />

        {/* Right Glow */}
        <div className="absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-green-500/5 blur-[180px]" />
      </div>

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Side */}
        <div className="hidden lg:flex items-center px-16">
          <div className="max-w-2xl">
            {/* Logo */}
            <div className="mb-12 flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-500/20" />

              <span className="font-heading text-3xl font-bold text-white">
                InSyght
              </span>
            </div>

            {/* Heading */}
            {/* <h1 className="font-heading text-6xl font-bold leading-[1.05] text-white">
              Understand
              <br />
              financial
              <br />
              documents
              <br />
              <span className="gradient-text">instantly.</span>
            </h1> */}
            <h1 className="font-heading text-6xl font-bold leading-[1.05] text-white">
              Understand financial
              <br />
              documents <span className="gradient-text">instantly.</span>
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-lg text-lg leading-8 text-zinc-400">
              AI-powered document intelligence that helps users understand
              complex financial and legal documents while discovering the right
              financial products.
            </p>

            {/* Features */}
            <div className="mt-16 space-y-6">
              <Feature
                icon={<FileText className="size-5" />}
                title="Document Intelligence"
                description="Summaries, risks, key clauses and actionable insights."
              />

              <Feature
                icon={<Sparkles className="size-5" />}
                title="Credit Recommendations"
                description="Personalized card matching based on your profile."
              />

              <Feature
                icon={<ShieldCheck className="size-5" />}
                title="Secure & Private"
                description="Encrypted storage and privacy-first architecture."
              />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-12 lg:px-16">
          <div className="w-full max-w-lg">
            {/* Mobile Logo */}
            <div className="mb-10 text-center lg:hidden">
              <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600" />

              <h1 className="font-heading text-3xl font-bold text-white">
                InSyght
              </h1>
            </div>

            {/* Form Header */}
            <div className="mb-8">
              <h2 className="font-heading text-4xl font-bold text-white">
                {title}
              </h2>

              <p className="mt-3 text-zinc-400">{subtitle}</p>
            </div>

            {/* Form */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-400">
        {icon}
      </div>

      <div>
        <h3 className="font-medium text-white">{title}</h3>

        <p className="mt-1 text-sm leading-6 text-zinc-400">
          {description}
        </p>
      </div>
    </div>
  );
}