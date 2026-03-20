import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning";
}

function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const baseClass = "inline-flex items-center rounded-xl border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2";
  
  const variants = {
    default:
      "border-transparent bg-emerald-700 text-text hover:bg-emerald-600",
    secondary:
      "border-transparent bg-beige-100 text-emerald-900 hover:bg-beige-50",
    destructive:
      "border-transparent bg-error text-text hover:bg-red-600",
    outline: "text-text border-emerald-700",
    success: "border-transparent bg-success text-emerald-900",
    warning: "border-transparent bg-warning text-emerald-900",
  }

  return (
    <div className={cn(baseClass, variants[variant], className)} {...props} />
  )
}

export { Badge }
