import * as React from "react"
import { cn } from "@/lib/utils"

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <div className="relative group">
        <select
          className={cn(
            "flex w-full appearance-none rounded-xl border border-emerald-800 bg-surface px-4 py-3.5 text-base md:text-lg ring-offset-bg file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-text font-body cursor-pointer transition-all duration-200 rtl:pl-12 rtl:pr-4 ltr:pr-12 ltr:pl-4",
            error && "border-error focus-visible:ring-error shadow-[0_0_10px_rgba(239,68,68,0.1)]",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute inset-y-0 flex items-center px-3 text-text-muted group-hover:text-gold-400 transition-colors ltr:right-0 rtl:left-0">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    )
  }
)
Select.displayName = "Select"

export { Select }
