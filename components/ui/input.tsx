import * as React from "react";

import { cn } from "@/lib/utils";

function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full min-w-0 rounded-md",
        "border border-zinc-700",
        "bg-zinc-900/50",
        "px-4 text-sm text-white",
        "transition-all duration-200",

        "placeholder:text-zinc-500",

        "hover:border-zinc-600",

        "focus-visible:border-emerald-500",
        "focus-visible:ring-4 focus-visible:ring-emerald-500/10",

        "outline-none",

        className
      )}
      {...props}
    />
  );
}

export { Input };